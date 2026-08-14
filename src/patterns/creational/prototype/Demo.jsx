import React, { useState } from 'react';
import { Circle, Rectangle, ShapePrototypeRegistry } from './pattern.js';

const registry = new ShapePrototypeRegistry();
registry.register('dot', new Circle(40, 40, '#6fb7e8', 14));
registry.register('block', new Rectangle(40, 40, '#e0954c', 46, 30));

export default function Demo() {
  const [shapes, setShapes] = useState([
    registry.spawn('dot', { x: 60, y: 60 }),
    registry.spawn('block', { x: 160, y: 70 }),
  ]);

  const cloneShape = (shape) => {
    // The calling code has no idea whether `shape` is a Circle or a
    // Rectangle - it just calls .clone() and gets back the right thing.
    const copy = shape.clone();
    copy.x += 22;
    copy.y += 22;
    copy.fill = '#7fd8a0';
    setShapes((s) => [...s, copy]);
  };

  const spawnFromRegistry = (key) => {
    const s = registry.spawn(key, { x: 30 + Math.random() * 220, y: 30 + Math.random() * 140 });
    setShapes((cur) => [...cur, s]);
  };

  const removeShape = (id) => setShapes((s) => s.filter((sh) => sh.id !== id));

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <button className="btn" onClick={() => spawnFromRegistry('dot')}>Spawn from registry: "dot"</button>
        <button className="btn" onClick={() => spawnFromRegistry('block')}>Spawn from registry: "block"</button>
      </div>

      <svg width="100%" height="220" viewBox="0 0 340 220" style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 4 }}>
        {shapes.map((s) =>
          s instanceof Circle ? (
            <circle key={s.id} cx={s.x} cy={s.y} r={s.radius} fill={s.fill} stroke="#fff" strokeOpacity={0.15} />
          ) : (
            <rect key={s.id} x={s.x} y={s.y} width={s.width} height={s.height} fill={s.fill} rx={4} stroke="#fff" strokeOpacity={0.15} />
          )
        )}
      </svg>

      <div style={{ marginTop: 14 }}>
        {shapes.map((s) => (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-muted)', padding: '4px 0' }}>
            <span style={{ flex: 1 }}>{s.describe()}</span>
            <button className="btn" onClick={() => cloneShape(s)}>clone()</button>
            <button className="btn" onClick={() => removeShape(s.id)}>remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
