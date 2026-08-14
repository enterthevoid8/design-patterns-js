import React, { useState } from 'react';
import { OrderFacade } from './pattern.js';

const facade = new OrderFacade();

export default function Demo() {
  const [order, setOrder] = useState({ sku: 'SKU-1029', qty: 1, amount: 49.0, currency: 'USD', email: 'ada@lovelace.dev' });
  const [steps, setSteps] = useState([]);
  const [running, setRunning] = useState(false);

  const placeOrder = async () => {
    setRunning(true);
    setSteps([]);
    // The component only ever calls one method. It has no idea that four
    // subsystems, in a specific required order, run underneath it.
    const result = facade.placeOrder(order);
    for (const step of result) {
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 260));
      setSteps((s) => [...s, step]);
    }
    setRunning(false);
  };

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 8 }}>
        <div className="field">
          <label>SKU / Qty</label>
          <input type="text" value={`${order.sku} x${order.qty}`} readOnly />
        </div>
        <div className="field">
          <label>Amount</label>
          <input type="text" value={`$${order.amount.toFixed(2)} ${order.currency}`} readOnly />
        </div>
      </div>

      <button className="btn primary" onClick={placeOrder} disabled={running}>
        {running ? 'facade.placeOrder(order) running…' : 'facade.placeOrder(order) →'}
      </button>

      <div className="log-console" style={{ marginTop: 16 }}>
        {steps.length === 0 && !running && <div className="line">No order placed yet.</div>}
        {steps.map((s, i) => <div className="line" key={i}>{s}</div>)}
      </div>
    </div>
  );
}
