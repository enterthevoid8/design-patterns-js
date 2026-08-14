import React, { useState } from 'react';
import Logger from './pattern.js';

// Every import of this module shares the same singleton instance - exactly
// like every file in a real app importing the same Logger module would.
const logger = Logger.getInstance();

export default function Demo() {
  const [logs, setLogs] = useState(logger.getLogs());
  const [check, setCheck] = useState(null);

  const addLog = (source, message) => {
    logger.log(source, message);
    setLogs(logger.getLogs());
  };

  const runIdentityCheck = () => {
    const a = Logger.getInstance();
    const b = new Logger(); // still returns the same object!
    const c = Logger.getInstance();
    setCheck({ sameRef: a === b && b === c, id: a.getId() });
  };

  const reset = () => {
    logger.clear();
    setLogs([]);
    setCheck(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        <button className="btn" onClick={() => addLog('Auth', 'User signed in')}>
          Log from Auth module
        </button>
        <button className="btn" onClick={() => addLog('Payments', 'Charge succeeded ($42.00)')}>
          Log from Payments module
        </button>
        <button className="btn" onClick={() => addLog('UI', 'Modal opened')}>
          Log from UI module
        </button>
        <button className="btn primary" onClick={runIdentityCheck}>
          Run identity check
        </button>
        <button className="btn" onClick={reset}>Clear</button>
      </div>

      {check && (
        <div className="callout">
          <strong>new Logger() === Logger.getInstance() → {String(check.sameRef)}.</strong>{' '}
          All three modules above are talking to the exact same object (instance id{' '}
          <code>{check.id}</code>), created once at <code>{logger.getCreatedAt()}</code>, no
          matter how they obtained the reference.
        </div>
      )}

      <div className="log-console">
        {logs.length === 0 && <div className="line">No entries yet — click a module button above.</div>}
        {logs.map((l) => (
          <div className="line" key={l.id}>
            <span className="t">{l.time}</span>[{l.source}] {l.message}
          </div>
        ))}
      </div>
    </div>
  );
}
