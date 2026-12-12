import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { fmt, emojiFor } from '../utils.js';

const COLORS = ['#0f3d2b', '#1f9d55', '#5fd48a', '#a5e3bd', '#2f6f4f', '#7fbf99', '#c9efd8'];

export default function CategoryCard({ categories, spent }) {
  return (
    <div className="card">
      <h3>Where your money went</h3>
      {categories.length === 0 ? (
        <p className="muted">No spending yet this month. Add your first one above.</p>
      ) : (
        <div className="cat-wrap">
          <div className="donut">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={categories} dataKey="total" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={2}>
                  {categories.map((c, i) => (
                    <Cell key={c.name} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `₹${fmt(v)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="cat-list">
            {categories.map((c, i) => (
              <li key={c.name}>
                <span className="dot" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="cat-name">{emojiFor(c.name)} {c.name}</span>
                <span className="cat-amt">₹{fmt(c.total)}</span>
                <span className="muted small">{spent > 0 ? Math.round((c.total / spent) * 100) : 0}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
