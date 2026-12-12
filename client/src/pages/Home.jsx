import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import { todayStr, fmt, monthTitle, shiftMonth } from '../utils.js';
import Logo from '../components/Logo.jsx';
import AddSpending from '../components/AddSpending.jsx';
import MonthChart from '../components/MonthChart.jsx';
import CompareCard from '../components/CompareCard.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import BudgetCard from '../components/BudgetCard.jsx';
import Entries from '../components/Entries.jsx';

function statusText(s, isCurrent) {
  const when = isCurrent ? 'so far this month' : `in ${monthTitle(s.month)}`;
  if (s.status === 'nobudget') return { text: 'Set your daily budget below to start tracking.', tone: 'neutral' };
  if (s.status === 'saved') return { text: `You saved ₹${fmt(s.diff)} ${when}.`, tone: 'good' };
  return { text: `You spent ₹${fmt(-s.diff)} too much ${when}.`, tone: 'bad' };
}

function tip(s) {
  if (s.status === 'nobudget' || s.categories.length === 0) return null;
  const top = s.categories[0];
  if (s.status === 'over') {
    return `Most of your money went to ${top.name} (₹${fmt(top.total)}). Cut it by a little and you can get back on track.`;
  }
  return `Good going. ${top.name} is your biggest spending at ₹${fmt(top.total)}. Keep the daily limit and you will save more.`;
}

export default function Home({ user, onLogout }) {
  const today = todayStr();
  const currentMonth = today.slice(0, 7);

  const [month, setMonth] = useState(currentMonth);
  const [summary, setSummary] = useState(null);
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [s, e] = await Promise.all([
        api(`/expenses/summary?month=${month}&today=${today}`),
        api(`/expenses?month=${month}`),
      ]);
      setSummary(s);
      setEntries(e);
      setError('');
    } catch (err) {
      if (err.status === 401) onLogout();
      else setError(err.message);
    }
  }, [month, today, onLogout]);

  useEffect(() => {
    load();
  }, [load]);

  const isCurrent = month === currentMonth;
  const status = summary ? statusText(summary, isCurrent) : null;
  const advice = summary ? tip(summary) : null;

  return (
    <div className="page">
      <header className="topbar">
        <Logo />
        <div className="topbar-right">
          <span className="user-pill">{user.username}</span>
          <button className="btn-ghost" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main className="container">
        <section className={`hero ${status ? `hero-${status.tone}` : ''}`}>
          <div>
            <p className="hero-hello">Hello {user.username}</p>
            <h1>{status ? status.text : 'Loading your month...'}</h1>
            {advice && <p className="hero-tip">{advice}</p>}
          </div>
          {summary && (
            <div className="hero-stats">
              <div>
                <span>Spent</span>
                <strong>₹{fmt(summary.spent)}</strong>
              </div>
              <div>
                <span>Budget so far</span>
                <strong>₹{fmt(summary.budgetSoFar)}</strong>
              </div>
            </div>
          )}
        </section>

        {error && <p className="error banner-error" role="alert">{error}</p>}

        <div className="month-switch">
          <button onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Previous month">‹</button>
          <strong>{monthTitle(month)}</strong>
          <button
            onClick={() => setMonth(shiftMonth(month, 1))}
            disabled={isCurrent}
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        <AddSpending onAdded={load} />

        {summary && (
          <>
            <div className="grid grid-wide">
              <MonthChart summary={summary} />
              <CompareCard last3={summary.last3} />
            </div>
            <div className="grid">
              <CategoryCard categories={summary.categories} spent={summary.spent} />
              <BudgetCard summary={summary} onChanged={load} />
            </div>
            <Entries entries={entries} onChanged={load} />
          </>
        )}
      </main>

      <footer className="footer">Made with care. Your data stays in your own account.</footer>
    </div>
  );
}
