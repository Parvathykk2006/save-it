export const pad = (n) => String(n).padStart(2, '0');

// Today's date in the user's own time zone: "YYYY-MM-DD"
export function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const fmt = (n) =>
  Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });

export function monthTitle(m) {
  const [y, mo] = m.split('-').map(Number);
  return new Date(y, mo - 1, 1).toLocaleString('en-IN', { month: 'long', year: 'numeric' });
}

export function shiftMonth(m, delta) {
  const [y, mo] = m.split('-').map(Number);
  const d = new Date(y, mo - 1 + delta, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

export function shortDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleString('en-IN', { day: 'numeric', month: 'short' });
}

export const CATEGORIES = [
  { name: 'Food', emoji: '🍛' },
  { name: 'Travel', emoji: '🚌' },
  { name: 'Shopping', emoji: '🛍️' },
  { name: 'Bills', emoji: '💡' },
  { name: 'Fun', emoji: '🎬' },
  { name: 'Health', emoji: '💊' },
  { name: 'Other', emoji: '✨' },
];

export const emojiFor = (name) =>
  (CATEGORIES.find((c) => c.name === name) || { emoji: '✨' }).emoji;
