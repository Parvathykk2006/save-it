const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

const makeToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

const publicUser = (user) => ({
  id: user._id,
  username: user.username,
  dailyBudget: user.dailyBudget,
});

function cleanCredentials(body) {
  const username = String((body && body.username) || '').trim().toLowerCase();
  const password = String((body && body.password) || '');
  return { username, password };
}

router.post('/register', async (req, res) => {
  try {
    const { username, password } = cleanCredentials(req.body);

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      return res.status(400).json({ message: 'Username must be 3-20 letters, numbers or _' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    if (await User.findOne({ username })) {
      return res.status(409).json({ message: 'This username is already taken' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, passwordHash });
    res.status(201).json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong. Try again' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = cleanCredentials(req.body);
    const user = await User.findOne({ username });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return res.status(401).json({ message: 'Wrong username or password' });

    res.json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong. Try again' });
  }
});

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ message: 'Please login again' });
    res.json({ user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong. Try again' });
  }
});

router.put('/budget', auth, async (req, res) => {
  try {
    const dailyBudget = Number(req.body && req.body.dailyBudget);
    if (!Number.isFinite(dailyBudget) || dailyBudget < 0 || dailyBudget > 10000000) {
      return res.status(400).json({ message: 'Enter a valid budget amount' });
    }
    const user = await User.findByIdAndUpdate(req.userId, { dailyBudget }, { new: true });
    res.json({ user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong. Try again' });
  }
});

module.exports = router;
