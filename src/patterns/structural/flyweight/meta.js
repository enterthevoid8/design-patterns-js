export const meta = {
  number: 11,
  slug: 'flyweight',
  title: 'Flyweight',
  category: 'structural',
  tagline:
    'Share the common parts of many similar objects instead of storing them redundantly in every instance.',
  problem:
    'A forest scene needs thousands of Tree objects on screen. Each tree needs a species name, color, and texture reference, but that data is byte-for-byte identical across every tree of the same species. Storing a full independent copy of species/color/texture in every single Tree instance means memory use scales with the number of trees rendered, not the (much smaller) number of distinct species.',
  solution:
    'Split each tree\u2019s state into intrinsic state (species, color, texture - identical across many trees, and safe to share) and extrinsic state (x, y position - unique per tree). Cache one shared TreeType object per distinct intrinsic combination, and have every Tree instance hold only its extrinsic position plus a reference to the shared TreeType.',
  analogy:
    'A print shop keeps one physical stamp for each letter of the alphabet, reused across every document it stamps, rather than carving a brand-new "letter A" stamp every single time an A needs to appear on a page.',
  whenToUse: [
    'An application needs to create a very large number of similar objects that would otherwise strain memory.',
    'Most of an object\u2019s state can be made extrinsic (passed in per use) and the remainder - the intrinsic state - is shared across many instances.',
    'Object identity doesn\u2019t matter for the shared part - two trees of the same species truly can point at the exact same TreeType object safely.',
  ],
  pros: [
    'Can dramatically cut memory usage when many objects share large amounts of identical data.',
    'Centralizes the shared/intrinsic data in one cached place instead of duplicating it everywhere.',
  ],
  cons: [
    'Adds real complexity: state has to be carefully split into "shared" vs "per-instance," and extrinsic state must be threaded through method calls that need it.',
    'Only pays off at scale - for a handful of objects, it\u2019s not worth the added indirection.',
  ],
  structure: {
    nodes: [
      { id: 'factory', label: 'TreeTypeFactory', role: 'concrete', sub: '+get(name, color, tex)' },
      { id: 'flyweight', label: 'TreeType (shared)', role: 'concrete', sub: 'intrinsic: name, color' },
      { id: 'context', label: 'Tree (context)', role: 'concrete', sub: 'extrinsic: x, y' },
    ],
    edges: [
      { from: 'context', to: 'factory', label: 'requests via' },
      { from: 'factory', to: 'flyweight', label: 'caches & returns' },
      { from: 'context', to: 'flyweight', label: 'holds ref to' },
    ],
  },
  structureNote:
    'Many Tree contexts (one per placed tree) all hold a reference to the same handful of cached TreeType flyweight objects - the factory guarantees a given (species, color, texture) triple is only ever built once.',
  demoTitle: 'Thousands of trees, a handful of shared flyweights',
  demoDescription:
    'Plant trees and watch the tree count climb into the thousands while the unique TreeType count stays fixed at the number of distinct species - that gap is the memory Flyweight saves.',
  sourceFileName: 'pattern.js',
};
