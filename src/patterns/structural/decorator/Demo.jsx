import React, { useMemo, useState } from 'react';
import { buildOrder } from './pattern.js';

const ADDONS = [
  { key: 'milk', label: 'Milk (+$0.50)' },
  { key: 'sugar', label: 'Sugar (+$0.20)' },
  { key: 'whip', label: 'Whip (+$0.70)' },
];

export default function Demo() {
  const [selected, setSelected] = useState(['milk']);

  // Every checkbox toggle rebuilds the same base Coffee wrapped in a fresh
  // stack of decorators, in whatever order was selected.
  const order = useMemo(() => buildOrder(selected), [selected]);

  const toggle = (key) =>
    setSelected((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));

  return (
    <div>
      <p className="section-label">Add-ons (each wraps the beverage one more layer)</p>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {ADDONS.map((a) => (
          <button
            key={a.key}
            className="btn"
            style={selected.includes(a.key) ? { borderColor: 'var(--copper)', color: 'var(--copper)' } : undefined}
            onClick={() => toggle(a.key)}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="callout">
        <strong>order.describe(): </strong>{order.describe()}
        <br />
        <strong>order.cost(): </strong>${order.cost().toFixed(2)}
      </div>

      <p className="prose" style={{ marginTop: 14 }}>
        Toggling checkboxes doesn't pick between pre-built classes like{' '}
        <code>MilkSugarCoffee</code> - it wraps <code>new Coffee()</code> in a fresh chain of
        decorators every time, so any combination is possible without a combinatorial explosion
        of subclasses.
      </p>
    </div>
  );
}
