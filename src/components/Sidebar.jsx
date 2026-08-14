import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { registry, CATEGORY_ORDER, CATEGORY_META } from '../patterns/registry.js';

export default function Sidebar() {
  const [open, setOpen] = useState({ creational: true, structural: true, behavioral: true });

  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: registry.filter((p) => p.category === cat),
  }));

  return (
    <aside className="sidebar">
      <NavLink to="/" style={{ display: 'block' }}>
        <div className="brand">
          <span className="brand-mark">
            PATTERNS<span className="slash">/23</span>
          </span>
        </div>
      </NavLink>
      <div className="brand-sub" style={{ padding: '0 8px 18px', marginTop: '-10px' }}>
        Gang of Four — JS &amp; React
      </div>

      {grouped.map(({ cat, items }) => (
        <div className="nav-group" key={cat}>
          <button
            className="nav-group-header"
            onClick={() => setOpen((o) => ({ ...o, [cat]: !o[cat] }))}
          >
            {open[cat] ? '▾' : '▸'} {CATEGORY_META[cat].label}
            <span className="nav-group-count">{items.length}</span>
          </button>
          {open[cat] &&
            items.map((p) => (
              <NavLink
                key={p.slug}
                to={`/pattern/${p.slug}`}
                className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
              >
                <span className="nav-item-num">{String(p.number).padStart(2, '0')}</span>
                {p.title}
              </NavLink>
            ))}
        </div>
      ))}
    </aside>
  );
}
