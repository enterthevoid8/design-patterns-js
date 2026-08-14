export const meta = {
  number: 8,
  slug: 'composite',
  title: 'Composite',
  category: 'structural',
  tagline:
    'Compose objects into tree structures and let clients treat individual objects and compositions of objects uniformly.',
  problem:
    'A file explorer\u2019s tree mixes individual files with folders that themselves contain files and more folders, nested arbitrarily deep. Code that wants to answer "how big is this?" for an arbitrary node would otherwise need an explicit check at every level - "if it\u2019s a file, return its size; if it\u2019s a folder, loop over children and recurse" - repeated everywhere the tree is walked.',
  solution:
    'Give the leaf (File) and the container (Folder) the exact same interface. A Folder\u2019s getSize() simply asks each of its children for their size and sums the results, without caring whether a given child is itself a File or another Folder - the recursion "just works" because every node, at any depth, speaks the same interface.',
  analogy:
    'A company org chart: asking "what\u2019s this person\u2019s total headcount under them?" works the same way whether you\u2019re asking about an individual contributor (headcount = 0) or a VP (headcount = sum of every report\u2019s headcount, recursively) - you never need a different question depending on rank.',
  whenToUse: [
    'Your data is naturally tree-shaped (file systems, UI component trees, org charts, nested menus).',
    'You want client code to treat a single object and a group of objects through one identical interface.',
    'You expect to recurse over the structure repeatedly (rendering, totaling, searching) and want that logic written exactly once.',
  ],
  pros: [
    'Client code that walks the tree never needs to distinguish leaves from composites.',
    'Adding new leaf or composite types doesn\u2019t require changing existing tree-walking code.',
    'Recursive operations (size, rendering, search) fall out naturally from the shared interface.',
  ],
  cons: [
    'Can make the component interface overly general - some operations only make sense for composites (add/remove children), not leaves.',
    'Deeply nested trees can make it harder to restrict what type of children a given composite should accept.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'component', label: 'FileSystemNode', role: 'interface', sub: '+getSize()' },
      { id: 'leaf', label: 'FileNode (leaf)', role: 'concrete' },
      { id: 'composite', label: 'FolderNode (composite)', role: 'concrete', sub: '- children[]' },
    ],
    edges: [
      { from: 'client', to: 'component', label: 'uses' },
      { from: 'leaf', to: 'component', label: 'implements', dashed: true },
      { from: 'composite', to: 'component', label: 'implements', dashed: true },
      { from: 'composite', to: 'component', label: 'contains many' },
    ],
  },
  structureNote:
    'FolderNode both *implements* FileSystemNode and *contains* a list of FileSystemNode children (which may themselves be FolderNodes) - that self-referential containment is what makes the tree recursive.',
  demoTitle: 'A recursive file-explorer tree',
  demoDescription:
    'Click folders to expand/collapse. root.getSize() sums every descendant\u2019s size through one uniform interface, regardless of nesting depth.',
  sourceFileName: 'pattern.js',
};
