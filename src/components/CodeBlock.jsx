import React from 'react';

/**
 * A small, dependency-free syntax highlighter for the JavaScript snippets
 * shown in the "Source" tab of every pattern sheet. It is intentionally
 * lightweight (single regex pass per line) rather than pulling in a full
 * highlighting library, since the only input it ever receives is our own
 * pattern source files loaded via Vite's `?raw` import.
 */
const KEYWORDS =
  'const|let|var|function|return|class|extends|new|this|if|else|for|while|' +
  'import|from|export|default|static|async|await|try|catch|finally|throw|' +
  'typeof|instanceof|null|undefined|true|false|super|switch|case|break|' +
  'continue|of|in|yield|get|set|delete|void|do';

const MASTER = new RegExp(
  '(//.*$)' +
    '|' +
    "(`(?:[^`\\\\]|\\\\.)*`|\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'\\\\]|\\\\.)*')" +
    '|' +
    '\\b(' +
    KEYWORDS +
    ')\\b' +
    '|' +
    '\\b(\\d+(?:\\.\\d+)?)\\b',
  'g'
);

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightLine(line) {
  const esc = escapeHtml(line);
  return esc.replace(MASTER, (m, com, str, kw, num) => {
    if (com) return `<span class="tok-com">${com}</span>`;
    if (str) return `<span class="tok-str">${str}</span>`;
    if (kw) return `<span class="tok-kw">${kw}</span>`;
    if (num) return `<span class="tok-num">${num}</span>`;
    return m;
  });
}

export default function CodeBlock({ code = '', showLineNumbers = true }) {
  const lines = code.replace(/\n+$/, '').split('\n');
  return (
    <div className="code-block">
      <pre style={{ margin: 0 }}>
        {lines.map((line, i) => (
          <div key={i}>
            {showLineNumbers && <span className="ln">{i + 1}</span>}
            <span dangerouslySetInnerHTML={{ __html: highlightLine(line) || ' ' }} />
          </div>
        ))}
      </pre>
    </div>
  );
}
