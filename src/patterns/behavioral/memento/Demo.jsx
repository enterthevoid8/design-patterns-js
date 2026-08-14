import React, { useState } from 'react';
import { Document, History } from './pattern.js';

const SNIPPETS = ['# Release notes\n', '- Added dark mode\n', '- Fixed login bug\n', '- Improved performance\n'];

export default function Demo() {
  const [doc] = useState(() => new Document());
  const [history] = useState(() => new History());
  const [, setTick] = useState(0);
  const rerender = () => setTick((t) => t + 1);

  const type = (snippet) => {
    doc.type(snippet);
    rerender();
  };

  const saveCheckpoint = () => {
    const label = `Checkpoint ${history.checkpoints.length + 1}`;
    history.push(doc.save(label));
    rerender();
  };

  const restore = (memento) => {
    doc.restore(memento);
    rerender();
  };

  return (
    <div>
      <p className="section-label">Type into the document</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        {SNIPPETS.map((s) => (
          <button key={s} className="btn" onClick={() => type(s)}>+ "{s.trim()}"</button>
        ))}
      </div>

      <div className="demo-surface" style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)', fontSize: 13, minHeight: 70, marginBottom: 14 }}>
        {doc.content || <span style={{ color: 'var(--text-dim)' }}>Empty document.</span>}
      </div>

      <button className="btn primary" onClick={saveCheckpoint}>doc.save() → push checkpoint</button>

      <p className="section-label" style={{ marginTop: 20 }}>Checkpoints (caretaker: History)</p>
      <div className="log-console">
        {history.checkpoints.length === 0 && <div className="line">No checkpoints saved yet.</div>}
        {history.checkpoints.map((m, i) => (
          <div className="line" key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="t">{m.timestamp}</span>
            <span style={{ flex: 1 }}>{m.label} ({m.getContent().length} chars)</span>
            <button className="btn" onClick={() => restore(m)}>restore</button>
          </div>
        ))}
      </div>
    </div>
  );
}
