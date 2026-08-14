import React, { useMemo, useState } from 'react';
import { parseQuery } from './pattern.js';

const PRODUCTS = [
  { name: 'Wireless Mouse', price: 25, category: 'electronics' },
  { name: 'Mechanical Keyboard', price: 120, category: 'electronics' },
  { name: '4K Monitor', price: 340, category: 'electronics' },
  { name: 'Coffee Beans', price: 15, category: 'grocery' },
  { name: 'Standing Desk', price: 410, category: 'furniture' },
  { name: 'Desk Lamp', price: 45, category: 'furniture' },
];

export default function Demo() {
  const [query, setQuery] = useState('price>100 AND category=electronics');

  const { expr, error, matches } = useMemo(() => {
    try {
      const expr = parseQuery(query);
      const matches = PRODUCTS.filter((p) => expr.interpret(p));
      return { expr, matches, error: null };
    } catch (err) {
      return { expr: null, matches: [], error: err.message };
    }
  }, [query]);

  return (
    <div>
      <div className="field">
        <label>Filter query (try: price&lt;50 OR category=grocery)</label>
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {error ? (
        <div className="callout" style={{ borderLeftColor: 'var(--red)' }}>⛔ {error}</div>
      ) : (
        <div className="callout">Parsed AST: <code>{expr.toString()}</code></div>
      )}

      <p className="section-label" style={{ marginTop: 18 }}>Matching products</p>
      <div className="log-console">
        {matches.length === 0 && <div className="line">No matches.</div>}
        {matches.map((p, i) => (
          <div className="line" key={i}>{p.name} — ${p.price} ({p.category})</div>
        ))}
      </div>
    </div>
  );
}
