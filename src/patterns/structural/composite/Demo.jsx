import React, { useMemo, useState } from 'react';
import { FileNode, FolderNode } from './pattern.js';
import { ChevronRight, ChevronDown, Folder, File as FileIcon } from 'lucide-react';

function buildTree() {
  const root = new FolderNode('project/');
  const src = new FolderNode('src/');
  src.add(new FileNode('index.js', 4));
  src.add(new FileNode('App.jsx', 6));

  const components = new FolderNode('components/');
  components.add(new FileNode('Button.jsx', 2));
  components.add(new FileNode('Sidebar.jsx', 5));
  src.add(components);

  root.add(src);
  root.add(new FileNode('package.json', 1));
  root.add(new FileNode('README.md', 3));
  return root;
}

function Node({ node, depth }) {
  const [open, setOpen] = useState(depth < 1);
  const isFolder = node instanceof FolderNode;

  return (
    <div>
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0',
          paddingLeft: depth * 18, cursor: isFolder ? 'pointer' : 'default',
          fontFamily: 'var(--font-mono)', fontSize: 13,
        }}
        onClick={() => isFolder && setOpen((o) => !o)}
      >
        {isFolder ? (
          open ? <ChevronDown size={14} color="var(--text-dim)" /> : <ChevronRight size={14} color="var(--text-dim)" />
        ) : (
          <span style={{ width: 14 }} />
        )}
        {isFolder ? <Folder size={14} color="var(--cyan)" /> : <FileIcon size={14} color="var(--text-dim)" />}
        <span>{node.getName()}</span>
        <span style={{ marginLeft: 'auto', color: 'var(--text-dim)' }}>{node.getSize()} KB</span>
      </div>
      {isFolder && open && node.children.map((child, i) => <Node key={i} node={child} depth={depth + 1} />)}
    </div>
  );
}

export default function Demo() {
  const root = useMemo(buildTree, []);
  return (
    <div>
      <Node node={root} depth={0} />
      <div className="callout" style={{ marginTop: 16 }}>
        <strong>root.getSize() → {root.getSize()} KB.</strong> That single call recursed through
        every nested folder automatically - the tree-walking code never once asked "is this a
        FileNode or a FolderNode?"
      </div>
    </div>
  );
}
