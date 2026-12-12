const express = require('express');
const Expense = require('../models/Expense');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const isMonth = (s) => typeof s === 'string' && /^\d{4}-\d{2}$/.test(s);
const round = (n) => Math.round(n * 100) / 100;

function shiftDate(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Add a spending
router.post('/', async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    const label = String(req.body.label || 'Other').trim().slice(0, 30) || 'Other';
    const note = String(req.body.note || '').trim().slice(0, 100);
    const date = req.body.date;

    if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
      return res.status(400).json({ message: 'Enter a valid amount' });
    }
    if (!isDate(date)) {
      return res.status(400).json({ message: 'Enter a valid date' });
    }

    const expense = await Expense.create({ user: req.userId, amount: round(amount), label, note, date });
    res.status(201).json({ expense });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not save. Try again' });
  }
});

// Month summary: chart data, status, last 3 days, categories
router.get('/summary', async (req, res) => {
  try {
    const { month, today } = req.query;
    if (!isMonth(month) || !isDate(today)) {
      return res.status(400).json({ message: 'month and today are required' });
    }

    const [year, mon] = month.split('-').map(Number);
    const daysInMonth = new Date(Date.UTC(year, mon, 0)).getUTCDate();

    const user = await User.findById(req.userId);
    const dailyBudget = user.dailyBudget || 0;

    const items = await Expense.find({
      user: req.userId,
      date: { $gte: `${month}-01`, $lte: `${month}-31` },
    }).lean();

    const daily = new Array(daysInMonth).fill(0);
    const categoryTotals = {};
    items.forEach((e) => {
      const day = Number(e.date.slice(8, 10));
      if (day >= 1 && day <= daysInMonth) daily[day - 1] += e.amount;
      categoryTotals[e.label] = (categoryTotals[e.label] || 0) + e.amount;
    });

    const currentMonth = today.slice(0, 7);
    let elapsed;
    if (month < currentMonth) elapsed = daysInMonth;
    else if (month > currentMonth) elapsed = 0;
    else elapsed = Number(today.slice(8, 10));

    const spent = daily.reduce((a, b) => a + b, 0);
    const budgetSoFar = dailyBudget * elapsed;
    const monthBudget = dailyBudget * daysInMonth;
    const diff = round(budgetSoFar - spent);

    let daysUnder = 0;
    let daysOver = 0;
    for (let i = 0; i < elapsed; i++) {
      if (daily[i] <= dailyBudget) daysUnder++;
      else daysOver++;
    }

    // Today and the two days before it
    const dates = [shiftDate(today, -2), shiftDate(today, -1), today];
    const recent = await Expense.find({ user: req.userId, date: { $in: dates } }).lean();
    const last3 = dates.map((date) => ({
      date,
      total: round(recent.filter((e) => e.date === date).reduce((a, e) => a + e.amount, 0)),
    }));

    const categories = Object.entries(categoryTotals)
      .map(([name, total]) => ({ name, total: round(total) }))
      .sort((a, b) => b.total - a.total);

    res.json({
      month,
      daysInMonth,
      dailyBudget,
      monthBudget: round(monthBudget),
      budgetSoFar: round(budgetSoFar),
      spent: round(spent),
      diff,
      status: dailyBudget === 0 ? 'nobudget' : diff >= 0 ? 'saved' : 'over',
      elapsed,
      monthEnded: month < currentMonth,
      followedBudget: spent <= monthBudget,
      daysUnder,
      daysOver,
      daily: daily.map((total, i) => ({ day: i + 1, total: round(total) })),
      categories,
      last3,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load summary' });
  }
});

// List of spendings in a month
router.get('/', async (req, res) => {
  try {
    const { month } = req.query;
    if (!isMonth(month)) return res.status(400).json({ message: 'month is required' });

    const items = await Expense.find({
      user: req.userId,
      date: { $gte: `${month}-01`, $lte: `${month}-31` },
    })
      .sort({ date: -1, createdAt: -1 })
      .lean();

    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Could not load spendings' });
  }
});

// Delete a spending
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Expense.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!removed) return res.status(404).json({ message: 'Spending not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

module.exports = router;
