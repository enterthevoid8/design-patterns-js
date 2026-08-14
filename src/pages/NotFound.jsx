import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="sheet">
      <div className="corner-bl" />
      <div className="corner-br" />
      <p className="section-label">404</p>
      <h1 style={{ fontFamily: 'var(--font-display)' }}>Sheet not found</h1>
      <p className="prose">That pattern isn't in this set. <Link to="/" style={{ color: 'var(--cyan)' }}>Back to the index →</Link></p>
    </div>
  );
}
