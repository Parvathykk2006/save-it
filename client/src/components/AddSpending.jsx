import { useState } from 'react';
import { api } from '../api.js';
import { CATEGORIES, todayStr } from '../utils.js';

export default function AddSpending({ onAdded }) {
  const [amount, setAmount] = useState('');
  const [label, setLabel] = useState('Food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(todayStr());
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setMsg(null);
    setBusy(true);
    try {
      await api('/expenses', {
        method: 'POST',
        body: { amount: Number(amount), label, note, date },
      });
      setAmount('');
      setNote('');
      setMsg({ ok: true, text: 'Spending added' });
      onAdded();
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="add-card" onSubmit={submit}>
      <h2>What did you spend?</h2>

      <div className="amount-row">
        <span className="rupee">₹</span>
        <input
          className="amount-input"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="any"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Amount in rupees"
          required
        />
      </div>

      <div className="chips" role="radiogroup" aria-label="Label">
        {CATEGORIES.map((c) => (
          <button
            type="button"
            key={c.name}
            role="radio"
            aria-checked={label === c.name}
            className={`chip ${label === c.name ? 'chip-on' : ''}`}
            onClick={() => setLabel(c.name)}
          >
            <span aria-hidden="true">{c.emoji}</span> {c.name}
          </button>
        ))}
      </div>

      <div className="add-extra">
        <input
          placeholder="Note (optional) e.g. bus to college"
          value={note}
          maxLength={100}
          onChange={(e) => setNote(e.target.value)}
          aria-label="Note"
        />
        <input
          type="date"
          value={date}
          max={todayStr()}
          onChange={(e) => setDate(e.target.value)}
          aria-label="Date"
          required
        />
      </div>

      <button className="btn btn-big" disabled={busy}>
        {busy ? 'Saving...' : 'Add spending'}
      </button>
      {msg && (
        <p className={msg.ok ? 'ok' : 'error'} role="status">
          {msg.text}
        </p>
      )}
    </form>
  );
}
