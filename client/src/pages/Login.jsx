import { useState } from 'react';
import { api, setToken } from '../api.js';
import { APP_NAME, TAGLINE } from '../config.js';
import Logo from '../components/Logo.jsx';

const SAMPLE_BARS = [38, 62, 45, 80, 52, 30, 70, 48, 58, 36, 66, 42];

export default function Login({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api(`/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        body: { username, password },
      });
      setToken(data.token);
      onAuth(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <section className="auth-brand">
        <Logo light />
        <div>
          <h1>{TAGLINE}.</h1>
          <p>
            Type what you spent, even cash and bus tickets. See your month in one chart and
            check if you stayed inside your daily budget.
          </p>
        </div>
        <div className="mini-bars" aria-hidden="true">
          {SAMPLE_BARS.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </section>

      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <h2>{mode === 'login' ? 'Welcome back' : `Join ${APP_NAME}`}</h2>
          <p className="muted">
            {mode === 'login' ? 'Login to see your spending.' : 'Create a free account in 10 seconds.'}
          </p>

          <label htmlFor="username">Username</label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            placeholder="e.g. arjun_21"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            placeholder="At least 6 characters"
            required
          />

          {error && <p className="error" role="alert">{error}</p>}

          <button className="btn" disabled={busy}>
            {busy ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>

          <p className="switch">
            {mode === 'login' ? 'New here?' : 'Already have an account?'}{' '}
            <button
              type="button"
              className="link"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
            >
              {mode === 'login' ? 'Create an account' : 'Login'}
            </button>
          </p>
        </form>
      </section>
    </div>
  );
}
