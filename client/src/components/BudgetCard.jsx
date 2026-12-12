import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { fmt } from '../utils.js';

export default function BudgetCard({ summary, onChanged }) {
  const [value, setValue] = useState(String(summary.dailyBudget || ''));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    setValue(summary.dailyBudget ? String(summary.dailyBudget) : '');
  }, [summary.dailyBudget]);

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await api('/auth/budget', { method: 'PUT', body: { dailyBudget: Number(value) } });
      setMsg({ ok: true, text: 'Budget saved' });
      onChanged();
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  const { dailyBudget, monthBudget, spent, daysUnder, daysOver, monthEnded, followedBudget, elapsed } = summary;
  const percent = monthBudget > 0 ? Math.min(100, Math.round((spent / monthBudget) * 100)) : 0;

  return (
    <div className="card">
      <h3>Your daily budget</h3>
      <form className="budget-form" onSubmit={save}>
        <span className="rupee small-rupee">₹</span>
        <input
          type="number"
          min="0"
          step="any"
          placeholder="e.g. 300"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Daily budget in rupees"
          required
        />
        <button className="btn btn-small" disabled={busy}>Save</button>
      </form>
      {msg && <p className={msg.ok ? 'ok' : 'error'} role="status">{msg.text}</p>}

      {dailyBudget > 0 ? (
        <>
          <div className="progress" aria-label={`${percent}% of month budget used`}>
            <div className={`progress-fill ${spent > monthBudget ? 'over' : ''}`} style={{ width: `${percent}%` }} />
          </div>
          <p className="small">
            ₹{fmt(spent)} spent of ₹{fmt(monthBudget)} month budget
          </p>

          <div className="day-stats">
            <div><strong>{daysUnder}</strong><span>days inside budget</span></div>
            <div><strong>{daysOver}</strong><span>days over budget</span></div>
          </div>

          {monthEnded ? (
            <p className={`verdict ${followedBudget ? 'good' : 'bad'}`}>
              {followedBudget
                ? `You followed your budget this month and kept ₹${fmt(monthBudget - spent)}.`
                : `You crossed your budget by ₹${fmt(spent - monthBudget)} this month.`}
            </p>
          ) : (
            <p className="muted small">
              {elapsed === 0 ? 'This month has not started yet.' : 'The final result shows when the month ends.'}
            </p>
          )}
        </>
      ) : (
        <p className="muted small">
          Set how much you want to spend each day. No salary needed.
        </p>
      )}
    </div>
  );
}
