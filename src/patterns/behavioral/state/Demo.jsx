import React, { useState } from 'react';
import { Order } from './pattern.js';

const ACTIONS = [
  { key: 'pay', label: 'pay()' },
  { key: 'ship', label: 'ship()' },
  { key: 'deliver', label: 'deliver()' },
  { key: 'cancel', label: 'cancel()' },
];

const STATUS_COLOR = {
  Pending: 'var(--text-muted)',
  Paid: 'var(--cyan)',
  Shipped: 'var(--copper)',
  Delivered: 'var(--green)',
  Cancelled: 'var(--red)',
};

export default function Demo() {
  const [order, setOrder] = useState(() => new Order());
  const [log, setLog] = useState([]);

  const attempt = (action) => {
    try {
      order[action]();
      setLog((l) => [`✅ ${action}() → now ${order.getStatus()}`, ...l]);
    } catch (err) {
      setLog((l) => [`⛔ ${err.message}`, ...l]);
    }
    setOrder((o) => Object.assign(Object.create(Object.getPrototypeOf(o)), o));
  };

  const newOrder = () => {
    setOrder(new Order());
    setLog([]);
  };

  return (
    <div>
      <div className="callout" style={{ marginBottom: 18 }}>
        Current status: <strong style={{ color: STATUS_COLOR[order.getStatus()] }}>{order.getStatus()}</strong>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        {ACTIONS.map((a) => (
          <button key={a.key} className="btn" onClick={() => attempt(a.key)}>order.{a.label}</button>
        ))}
        <button className="btn" onClick={newOrder}>New order</button>
      </div>

      <div className="log-console">
        {log.length === 0 && <div className="line">Try an action - not every action is legal from every status.</div>}
        {log.map((l, i) => <div className="line" key={i}>{l}</div>)}
      </div>
    </div>
  );
}
