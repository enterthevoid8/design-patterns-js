import React, { useState } from 'react';
import { Forest, TreeTypeFactory } from './pattern.js';

const SPECIES = [
  { name: 'Oak', color: '#7fd8a0', texture: 'oak-bark.png' },
  { name: 'Pine', color: '#5f9ea0', texture: 'pine-bark.png' },
  { name: 'Birch', color: '#e8e2c8', texture: 'birch-bark.png' },
];

export default function Demo() {
  const [forest] = useState(() => new Forest());
  const [, setTick] = useState(0);

  const plantMany = (count) => {
    for (let i = 0; i < count; i++) {
      const s = SPECIES[Math.floor(Math.random() * SPECIES.length)];
      forest.plant(
        Math.round(Math.random() * 300),
        Math.round(Math.random() * 140),
        s.name, s.color, s.texture
      );
    }
    setTick((t) => t + 1);
  };

  const reset = () => {
    forest.trees = [];
    TreeTypeFactory._resetForTests();
    setTick((t) => t + 1);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <button className="btn primary" onClick={() => plantMany(200)}>Plant 200 trees</button>
        <button className="btn" onClick={() => plantMany(2000)}>Plant 2,000 trees</button>
        <button className="btn" onClick={reset}>Clear forest</button>
      </div>

      <svg width="100%" height="170" viewBox="0 0 300 140" style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 4 }}>
        {forest.trees.slice(-2000).map((t, i) => (
          <circle key={i} cx={t.x} cy={t.y} r={2.2} fill={t.type.color} opacity={0.85} />
        ))}
      </svg>

      <div className="callout" style={{ marginTop: 16 }}>
        <strong>{forest.count().toLocaleString()}</strong> Tree instances placed, but only{' '}
        <strong>{forest.uniqueTypeCount()}</strong> unique <code>TreeType</code> flyweight objects
        were ever created - every tree just references one of those {SPECIES.length} shared
        objects instead of duplicating species/color/texture data per tree.
      </div>
    </div>
  );
}
