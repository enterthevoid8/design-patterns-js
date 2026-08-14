import React, { useMemo, useState } from 'react';
import { Book, Electronics, Grocery, PriceVisitor, ShippingWeightVisitor, ReceiptLineVisitor } from './pattern.js';

const CART = [
  new Book('Design Patterns', 42.0),
  new Electronics('Wireless Mouse', 25.0, 0.3),
  new Grocery('Coffee Beans 1kg', 14.5),
];

const VISITORS = {
  price: { instance: new PriceVisitor(), label: 'PriceVisitor (tax-adjusted)', unit: '$' },
  weight: { instance: new ShippingWeightVisitor(), label: 'ShippingWeightVisitor', unit: 'kg' },
  receipt: { instance: new ReceiptLineVisitor(), label: 'ReceiptLineVisitor', unit: '' },
};

export default function Demo() {
  const [visitorKey, setVisitorKey] = useState('price');
  const visitor = VISITORS[visitorKey];

  const results = useMemo(
    () => CART.map((item) => item.accept(visitor.instance)),
    [visitor]
  );

  const total = typeof results[0] === 'number' ? results.reduce((a, b) => a + b, 0) : null;

  return (
    <div>
      <div className="field" style={{ maxWidth: 260, marginBottom: 16 }}>
        <label>Apply visitor to every cart item</label>
        <select value={visitorKey} onChange={(e) => setVisitorKey(e.target.value)}>
          {Object.entries(VISITORS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      <div className="log-console">
        {CART.map((item, i) => (
          <div className="line" key={i}>
            {item.constructor.name}: {String(results[i])}{visitor.unit && typeof results[i] === 'number' ? ` ${visitor.unit}` : ''}
          </div>
        ))}
      </div>

      {total !== null && (
        <div className="callout" style={{ marginTop: 14 }}>
          <strong>Total: {total.toFixed(2)}{visitor.unit}</strong>
        </div>
      )}

      <p className="prose" style={{ marginTop: 14 }}>
        Book, Electronics, and Grocery never change when a new visitor is added - each already
        exposes exactly one method, <code>accept(visitor)</code>, which simply calls back the
        matching <code>visit*()</code> method on whatever visitor it's handed.
      </p>
    </div>
  );
}
