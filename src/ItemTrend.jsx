import { useEffect, useState } from 'react';
import { api } from './api';
import { inr } from './Sheets.jsx';

const chip = (n) => n.split(' ')[0].slice(0, 3);

// Fixed quick-pick chips. Edit this list to add or remove items.
const ITEMS = [
  'House rent', 'Electricity bill', 'Water bill', 'Ration', 'Loan EMI', 'Aai medication', 'BC', 'Chapati',
  'Gas cylinder', 'Walnuts', 'Milk', 'Petrol', 'Fruits and vegetables', 'Vada', 'Chana Singh Dana', 'Eggs',
];

// How much was spent on one item (e.g. petrol) in each month.
// Separate alternatives with commas, e.g. "petrol, पेट्रोल".
export default function ItemTrend() {
  const [q, setQ] = useState('chapati');
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => { api.itemTrend(q).then(setRows).catch(() => setRows([])); }, 300);
    return () => clearTimeout(t);
  }, [q]);

  const total = rows.reduce((s, r) => s + r.total, 0);
  const count = rows.reduce((s, r) => s + r.count, 0);
  const max = Math.max(1, ...rows.map((r) => r.total));
  const hi = rows.reduce((a, r) => (r.total > (a?.total ?? 0) ? r : a), null);

  return (
    <div className="trend" style={{ marginTop: 12 }}>
      <b>Item trend</b>
      <input className="search" style={{ marginTop: 10 }} type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder="Item (e.g. petrol, पेट्रोल)" aria-label="Item name" />
      <div className="sug">
        {ITEMS.map((n) => (
          <button type="button" className="chip s" key={n} aria-pressed={q.trim().toLowerCase() === n.toLowerCase()} onClick={() => setQ(n)}>{n}</button>
        ))}
      </div>
      {!q.trim() ? (
        <div className="empty">Type an item name or tap one above.</div>
      ) : count === 0 ? (
        <div className="empty">No spending matches that name.</div>
      ) : (
        <>
          <div className="isum">Total <b>{inr(total)}</b> · {count} entries · highest in <b>{chip(hi.name)}</b> ({inr(hi.total)})</div>
          {rows.map((r) => (
            <div className="irow" key={r._id}>
              <span className="im">{chip(r.name)}</span>
              <div className="ib"><i style={{ width: (r.total / max) * 100 + '%', ...(r === hi ? { background: 'var(--out)' } : {}) }} /></div>
              <span className="iv">{r.count ? <>{inr(r.total)} <small>{r.count}×</small></> : '—'}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}