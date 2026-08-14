import React from 'react';
import { Link } from 'react-router-dom';
import { registry, CATEGORY_ORDER, CATEGORY_META } from '../patterns/registry.js';

export default function Home() {
  return (
    <div>
      <div className="hero">
        <h1>
          23 blueprints for<br />shaping <span className="accent">object interaction.</span>
        </h1>
        <p>
          Every Gang-of-Four design pattern, implemented as runnable vanilla JavaScript and
          wired into a live, interactive React demo — each one framed as a numbered drafting
          sheet: intent, structure, working code, and the trade-offs that decide whether it
          belongs in your codebase at all.
        </p>
      </div>

      <div className="category-grid">
        {CATEGORY_ORDER.map((cat) => {
          const items = registry.filter((p) => p.category === cat);
          const meta = CATEGORY_META[cat];
          return (
            <div className="category-card" key={cat}>
              <span className={`chip ${cat}`}>{meta.label}</span>
              <h3>{meta.title}</h3>
              <p>{meta.description}</p>
              <Link to={`/pattern/${items[0].slug}`} className="btn">
                Open sheet {String(items[0].number).padStart(2, '0')} →
              </Link>
            </div>
          );
        })}
      </div>

      <p className="section-label">All 23 patterns</p>
      <div className="pattern-grid">
        {registry.map((p) => (
          <Link to={`/pattern/${p.slug}`} className="pattern-card" key={p.slug}>
            <div className="num">N° {String(p.number).padStart(2, '0')}</div>
            <div className="name">{p.title}</div>
            <div className="tag">{p.category}</div>
          </Link>
        ))}
      </div>

      <div className="footer-note">
        design-patterns-js — clone it, `npm install`, `npm run dev`. See README.md for the full index.
      </div>
    </div>
  );
}
