import React, { useState } from 'react';
import { getPaymentProcessor } from './pattern.js';

export default function Demo() {
  const [gateway, setGateway] = useState('stripe');
  const [amount, setAmount] = useState(24.99);
  const [currency, setCurrency] = useState('USD');
  const [receipts, setReceipts] = useState([]);

  const checkout = () => {
    // Our checkout code only ever calls processor.pay(amount, currency) -
    // it never knows or cares whether that's backed by Stripe or PayPal.
    const processor = getPaymentProcessor(gateway);
    const receipt = processor.pay(Number(amount), currency);
    setReceipts((r) => [{ id: r.length + 1, receipt }, ...r]);
  };

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 8 }}>
        <div className="field">
          <label>Gateway</label>
          <select value={gateway} onChange={(e) => setGateway(e.target.value)}>
            <option value="stripe">Stripe (StripeAdapter)</option>
            <option value="paypal">PayPal (PayPalAdapter)</option>
          </select>
        </div>
        <div className="field">
          <label>Amount (USD)</label>
          <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
      </div>
      <button className="btn primary" onClick={checkout}>processor.pay(amount, currency) →</button>

      <div className="log-console" style={{ marginTop: 16 }}>
        {receipts.length === 0 && <div className="line">No transactions yet.</div>}
        {receipts.map((r) => <div className="line" key={r.id}>{r.receipt}</div>)}
      </div>
    </div>
  );
}
