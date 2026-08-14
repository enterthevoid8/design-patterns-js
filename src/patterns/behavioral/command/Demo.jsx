import React, { useState } from 'react';
import { Editor, InsertTextCommand, CommandHistory } from './pattern.js';

const WORDS = ['Hello', ' world', '! ', 'Design patterns', ' are', ' fun.'];

export default function Demo() {
  const [editor] = useState(() => new Editor());
  const [history] = useState(() => new CommandHistory());
  const [, setTick] = useState(0);
  const rerender = () => setTick((t) => t + 1);

  const typeWord = (word) => {
    // Wrap the action in a Command instead of mutating editor.text directly.
    const cmd = new InsertTextCommand(editor, word, editor.text.length);
    history.execute(cmd);
    rerender();
  };

  return (
    <div>
      <p className="section-label">Type via commands (each button = one InsertTextCommand)</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {WORDS.map((w) => (
          <button key={w} className="btn" onClick={() => typeWord(w)}>insert "{w.trim()}"</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <button className="btn primary" onClick={() => { history.undo(); rerender(); }} disabled={history.undoStack.length === 0}>
          ↺ Undo ({history.undoStack.length})
        </button>
        <button className="btn primary" onClick={() => { history.redo(); rerender(); }} disabled={history.redoStack.length === 0}>
          ↻ Redo ({history.redoStack.length})
        </button>
      </div>

      <div className="demo-surface" style={{ minHeight: 60, fontFamily: 'var(--font-body)', fontSize: 15 }}>
        {editor.text || <span style={{ color: 'var(--text-dim)' }}>Editor is empty — insert some words above.</span>}
      </div>
    </div>
  );
}
