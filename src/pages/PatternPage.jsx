import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { registry } from '../patterns/registry.js';
import StructureDiagram from '../components/StructureDiagram.jsx';
import CodeBlock from '../components/CodeBlock.jsx';

const TABS = ['Overview', 'Structure', 'Live Demo', 'Source'];

export default function PatternPage() {
  const { slug } = useParams();
  const pattern = registry.find((p) => p.slug === slug);
  const [tab, setTab] = useState('Overview');

  if (!pattern) return <Navigate to="/404" replace />;

  const idx = registry.indexOf(pattern);
  const prev = registry[(idx - 1 + registry.length) % registry.length];
  const next = registry[(idx + 1) % registry.length];
  const Demo = pattern.Demo;

  return (
    <div>
      <div className="sheet">
        <div className="corner-bl" />
        <div className="corner-br" />
        <div className="sheet-stamp">SHEET {String(pattern.number).padStart(2, '0')}/23</div>

        <div className="pattern-head">
          <div className="pattern-number">{String(pattern.number).padStart(2, '0')}</div>
          <div className="pattern-titleblock">
            <span className={`chip ${pattern.category}`}>{pattern.category}</span>
            <h1>{pattern.title}</h1>
            <p className="pattern-tagline">{pattern.tagline}</p>
          </div>
        </div>

        <div className="tabs">
          {TABS.map((t) => (
            <button key={t} className={`tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'Overview' && (
          <div>
            <p className="section-label">Problem</p>
            <div className="prose"><p>{pattern.problem}</p></div>

            <p className="section-label">Solution</p>
            <div className="prose"><p>{pattern.solution}</p></div>

            <div className="callout">
              <strong>Real-world analogy — </strong>{pattern.analogy}
            </div>

            <div className="two-col">
              <div>
                <p className="section-label">When to reach for it</p>
                <ul className="spec-list when">
                  {pattern.whenToUse.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
              <div>
                <div style={{ marginBottom: 18 }}>
                  <p className="section-label">Trade-offs — gains</p>
                  <ul className="spec-list pros">
                    {pattern.pros.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="section-label">Trade-offs — costs</p>
                  <ul className="spec-list cons">
                    {pattern.cons.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'Structure' && (
          <div>
            <p className="section-label">Participants &amp; relationships</p>
            <StructureDiagram nodes={pattern.structure.nodes} edges={pattern.structure.edges} columns={pattern.structure.columns} />
            <div style={{ marginTop: 18 }} className="prose">
              <p>{pattern.structureNote}</p>
            </div>
          </div>
        )}

        {tab === 'Live Demo' && (
          <div>
            <p className="section-label">{pattern.demoTitle || 'Interactive use case'}</p>
            {pattern.demoDescription && (
              <p className="prose" style={{ marginBottom: 16 }}>{pattern.demoDescription}</p>
            )}
            <div className="demo-surface">
              <Demo />
            </div>
          </div>
        )}

        {tab === 'Source' && (
          <div>
            <p className="section-label">{pattern.sourceFileName}</p>
            <CodeBlock code={pattern.source} />
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
        <Link to={`/pattern/${prev.slug}`} className="btn">← {prev.title}</Link>
        <Link to={`/pattern/${next.slug}`} className="btn">{next.title} →</Link>
      </div>
    </div>
  );
}
