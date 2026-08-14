import React, { useState } from 'react';
import { getThemeFactory } from './pattern.js';

export default function Demo() {
  const [theme, setTheme] = useState('light');

  // The client code below only ever talks to `factory` - it never imports
  // LightButton/DarkButton/LightCheckbox/DarkCheckbox directly, so it is
  // structurally impossible to accidentally mix a Light button with a
  // Dark checkbox once a factory has been chosen.
  const factory = getThemeFactory(theme);
  const button = factory.createButton().render();
  const checkbox = factory.createCheckbox().render();

  const light = theme === 'light';

  return (
    <div>
      <div className="field" style={{ maxWidth: 220 }}>
        <label>Active family</label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">LightThemeFactory</option>
          <option value="dark">DarkThemeFactory</option>
        </select>
      </div>

      <div
        style={{
          marginTop: 18,
          padding: 24,
          borderRadius: 6,
          border: '1px solid var(--border)',
          background: light ? '#eef3f8' : '#0b1622',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <button
          style={{
            padding: '9px 18px',
            borderRadius: 5,
            border: light ? '1px solid #b9c6d3' : '1px solid var(--copper)',
            background: light ? '#ffffff' : 'var(--copper)',
            color: light ? '#1b2733' : '#1b1206',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            cursor: 'default',
          }}
        >
          {button.label}
        </button>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: light ? '#1b2733' : '#dce8f2' }}>
          <input type="checkbox" defaultChecked readOnly />
          {checkbox.label}
        </label>

        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 11, color: light ? '#5c6b78' : 'var(--text-dim)' }}>
          family: {button.theme}
        </span>
      </div>

      <p className="prose" style={{ marginTop: 16 }}>
        Both widgets came from <code>factory.createButton()</code> and{' '}
        <code>factory.createCheckbox()</code> - swap the dropdown and the whole family
        changes together, atomically.
      </p>
    </div>
  );
}
