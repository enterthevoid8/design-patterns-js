import React from 'react';

const BOX_W = 168;
const BOX_H = 56;
const GAP_X = 56;
const GAP_Y = 56;
const PAD = 24;

function clipToRect(cx, cy, dx, dy, hw, hh) {
  if (dx === 0 && dy === 0) return [cx, cy];
  const scaleX = dx !== 0 ? hw / Math.abs(dx) : Infinity;
  const scaleY = dy !== 0 ? hh / Math.abs(dy) : Infinity;
  const scale = Math.min(scaleX, scaleY);
  return [cx + dx * scale, cy + dy * scale];
}

/**
 * Renders a small UML-ish participant diagram from a declarative
 * { nodes, edges, columns } description. Nodes are auto-laid into a grid
 * (reading order = participant importance, client first) so every pattern
 * only needs to describe *relationships*, not pixel coordinates.
 *
 * node: { id, label, role, sub }  role: 'client' | 'interface' | 'concrete'
 * edge: { from, to, label, dashed }
 */
export default function StructureDiagram({ nodes = [], edges = [], columns }) {
  const cols = columns || Math.min(3, Math.max(1, nodes.length));
  const rows = Math.ceil(nodes.length / cols);

  const positions = {};
  nodes.forEach((n, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions[n.id] = {
      x: PAD + col * (BOX_W + GAP_X),
      y: PAD + row * (BOX_H + GAP_Y),
    };
  });

  const width = PAD * 2 + cols * BOX_W + (cols - 1) * GAP_X;
  const height = PAD * 2 + rows * BOX_H + (rows - 1) * GAP_Y;

  return (
    <div className="diagram-wrap">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--cyan-dim, #4a86ab)" />
          </marker>
        </defs>

        {edges.map((e, i) => {
          const a = positions[e.from];
          const b = positions[e.to];
          if (!a || !b) return null;
          const acx = a.x + BOX_W / 2;
          const acy = a.y + BOX_H / 2;
          const bcx = b.x + BOX_W / 2;
          const bcy = b.y + BOX_H / 2;
          const dx = bcx - acx;
          const dy = bcy - acy;
          const [sx, sy] = clipToRect(acx, acy, dx, dy, BOX_W / 2 + 2, BOX_H / 2 + 2);
          const [ex, ey] = clipToRect(bcx, bcy, -dx, -dy, BOX_W / 2 + 6, BOX_H / 2 + 6);
          const mx = (sx + ex) / 2;
          const my = (sy + ey) / 2;
          const labelW = e.label ? e.label.length * 6.2 + 10 : 0;
          return (
            <g key={i}>
              <line
                x1={sx} y1={sy} x2={ex} y2={ey}
                className={`dedge-line${e.dashed ? ' dashed' : ''}`}
                markerEnd="url(#arrow)"
              />
              {e.label && (
                <>
                  <rect x={mx - labelW / 2} y={my - 9} width={labelW} height={15} fill="var(--bg-elevated, #0e1c2c)" />
                  <text x={mx} y={my + 3} textAnchor="middle" className="dedge-label">{e.label}</text>
                </>
              )}
            </g>
          );
        })}

        {nodes.map((n) => {
          const p = positions[n.id];
          return (
            <g key={n.id}>
              <rect
                x={p.x} y={p.y} width={BOX_W} height={BOX_H} rx={3}
                className={`dnode-box role-${n.role || 'concrete'}`}
              />
              {n.role && (
                <text x={p.x + 10} y={p.y + 16} className="dnode-role">{n.role.toUpperCase()}</text>
              )}
              <text x={p.x + 10} y={p.y + (n.role ? 36 : 28)} className="dnode-label">{n.label}</text>
              {n.sub && (
                <text x={p.x + 10} y={p.y + 48} className="dnode-role">{n.sub}</text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
