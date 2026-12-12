import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { fmt } from '../utils.js';

const NAMES = ['2 days ago', 'Yesterday', 'Today'];

export default function CompareCard({ last3 }) {
  const data = last3.map((d, i) => ({ name: NAMES[i], total: d.total }));
  const [, yesterday, today] = last3.map((d) => d.total);
  const diff = today - yesterday;

  let text;
  if (last3.every((d) => d.total === 0)) {
    text = 'Add your spending to compare the last 3 days.';
  } else if (diff > 0) {
    text = `Today you spent ₹${fmt(diff)} more than yesterday.`;
  } else if (diff < 0) {
    text = `Today you spent ₹${fmt(-diff)} less than yesterday. Nice!`;
  } else {
    text = 'Today is the same as yesterday.';
  }

  return (
    <div className="card">
      <h3>Today vs last 2 days</h3>
      <p className="compare-text">{text}</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
          <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip cursor={{ fill: '#eef7f1' }} formatter={(v) => [`₹${fmt(v)}`, 'Spent']} />
          <Bar dataKey="total" radius={[6, 6, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={d.name} fill={i === 2 ? '#0f3d2b' : '#8fd6a9'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
