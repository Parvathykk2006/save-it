import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, ReferenceLine, Cell, CartesianGrid,
} from 'recharts';
import { fmt } from '../utils.js';

export default function MonthChart({ summary }) {
  const { daily, dailyBudget, elapsed } = summary;

  return (
    <div className="card">
      <h3>Daily spending this month</h3>
      <p className="muted small">
        Green bars are inside your daily budget. Red bars crossed it.
      </p>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={daily} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#e3efe7" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} interval="preserveStartEnd" />
            <YAxis tickLine={false} axisLine={false} fontSize={12} />
            <Tooltip
              cursor={{ fill: '#eef7f1' }}
              formatter={(v) => [`₹${fmt(v)}`, 'Spent']}
              labelFormatter={(d) => `Day ${d}`}
            />
            {dailyBudget > 0 && (
              <ReferenceLine y={dailyBudget} stroke="#0f3d2b" strokeDasharray="5 4" />
            )}
            <Bar dataKey="total" radius={[5, 5, 0, 0]}>
              {daily.map((d) => (
                <Cell
                  key={d.day}
                  fill={
                    d.day > elapsed ? '#dcebe1' : dailyBudget > 0 && d.total > dailyBudget ? '#e0574a' : '#1f9d55'
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {dailyBudget > 0 && (
        <p className="muted small">Dashed line = your daily budget (₹{fmt(dailyBudget)})</p>
      )}
    </div>
  );
}
