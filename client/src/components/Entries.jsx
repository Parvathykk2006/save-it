import { api } from '../api.js';
import { fmt, emojiFor, shortDate } from '../utils.js';

export default function Entries({ entries, onChanged }) {
  async function remove(id) {
    try {
      await api(`/expenses/${id}`, { method: 'DELETE' });
      onChanged();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="card">
      <h3>This month's spendings</h3>
      {entries.length === 0 ? (
        <p className="muted">Nothing added yet.</p>
      ) : (
        <ul className="entries">
          {entries.map((e) => (
            <li key={e._id}>
              <span className="entry-emoji" aria-hidden="true">{emojiFor(e.label)}</span>
              <span className="entry-main">
                <strong>{e.label}</strong>
                <span className="muted small">{shortDate(e.date)}{e.note ? ` · ${e.note}` : ''}</span>
              </span>
              <span className="entry-amt">₹{fmt(e.amount)}</span>
              <button className="icon-btn" onClick={() => remove(e._id)} aria-label={`Delete ${e.label} spending`}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
