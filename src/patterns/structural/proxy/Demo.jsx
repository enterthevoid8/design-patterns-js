import React, { useState } from 'react';
import { ImageProxy, UserAccountService, ProtectedUserAccountService } from './pattern.js';

const GALLERY = ['sunset.jpg', 'mountains.jpg', 'harbor.jpg'];

export default function Demo() {
  const [proxies] = useState(() => GALLERY.map((url) => new ImageProxy(url)));
  const [, setTick] = useState(0);
  const [role, setRole] = useState('viewer');
  const [log, setLog] = useState([]);

  const loadImage = (proxy) => {
    proxy.render(); // may or may not construct RealImage depending on cache
    setTick((t) => t + 1);
  };

  const attemptDelete = () => {
    const service = new ProtectedUserAccountService(new UserAccountService(), role);
    try {
      const result = service.deleteUser('u_4471');
      setLog((l) => [`✅ ${result}`, ...l]);
    } catch (err) {
      setLog((l) => [`⛔ ${err.message}`, ...l]);
    }
  };

  return (
    <div>
      <p className="section-label">1. Virtual proxy — lazy, cached image loading</p>
      <div style={{ display: 'flex', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
        {proxies.map((p, i) => (
          <div key={i} style={{ width: 130, border: '1px solid var(--border)', borderRadius: 4, padding: 12, background: 'var(--bg)' }}>
            <div style={{
              height: 70, borderRadius: 3, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: p.isLoaded() ? 'linear-gradient(135deg, var(--cyan-dim), var(--cyan))' : '#0c1826',
              fontFamily: 'var(--font-mono)', fontSize: 10.5, color: p.isLoaded() ? '#04121c' : 'var(--text-dim)',
            }}>
              {p.isLoaded() ? 'RealImage loaded' : 'placeholder'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>{p.url}</div>
            <button className="btn" style={{ width: '100%' }} onClick={() => loadImage(p)}>
              {p.isLoaded() ? 're-render (cached)' : 'render() → load'}
            </button>
          </div>
        ))}
      </div>

      <p className="section-label">2. Protection proxy — role-gated action</p>
      <div className="field" style={{ maxWidth: 220 }}>
        <label>Current user role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">viewer</option>
          <option value="editor">editor</option>
          <option value="admin">admin</option>
        </select>
      </div>
      <button className="btn primary" onClick={attemptDelete}>service.deleteUser("u_4471") →</button>

      <div className="log-console" style={{ marginTop: 14 }}>
        {log.length === 0 && <div className="line">No attempts yet.</div>}
        {log.map((l, i) => <div className="line" key={i}>{l}</div>)}
      </div>
    </div>
  );
}
