import React, { useState } from 'react';
import { buildSupportChain } from './pattern.js';

const chain = buildSupportChain();

export default function Demo() {
  const [subject, setSubject] = useState('Password reset');
  const [severity, setSeverity] = useState(1);
  const [result, setResult] = useState(null);

  const submit = () => {
    // The caller only ever talks to `chain` (Level1Support) - it has no
    // idea Level2Support or ManagerSupport even exist.
    const outcome = chain.handle({ subject, severity: Number(severity) }, []);
    setResult(outcome);
  };

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 8 }}>
        <div className="field">
          <label>Ticket subject</label>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
        <div className="field">
          <label>Severity (1 = trivial, 5+ = unresolvable here)</label>
          <input type="number" min="1" max="7" value={severity} onChange={(e) => setSeverity(e.target.value)} />
        </div>
      </div>
      <button className="btn primary" onClick={submit}>chain.handle(ticket) →</button>

      {result && (
        <div className="callout" style={{ marginTop: 16 }}>
          <strong>Resolved by: {result.resolvedBy || 'nobody'}</strong>
        </div>
      )}

      <div className="log-console" style={{ marginTop: 10 }}>
        {!result && <div className="line">Submit a ticket to see it travel down the chain.</div>}
        {result && result.trace.map((line, i) => <div className="line" key={i}>{line}</div>)}
      </div>
    </div>
  );
}
