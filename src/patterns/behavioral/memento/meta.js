export const meta = {
  number: 17,
  slug: 'memento',
  title: 'Memento',
  category: 'behavioral',
  tagline:
    'Capture and externalize an object\u2019s internal state so it can be restored later, without violating its encapsulation.',
  problem:
    'A document editor wants named "save points" a user can jump back to at will. Storing the whole document\u2019s internal state somewhere external for later restoration is easy to get wrong: either the History/Caretaker ends up reaching directly into the Document\u2019s internals (breaking encapsulation), or the Document ends up needing to know about History\u2019s storage format.',
  solution:
    'Let the Document itself produce an opaque DocumentMemento snapshot via save(), and accept one back via restore(). The Caretaker (History) only ever stores and hands back whole memento objects - it never inspects or mutates their contents, so the document\u2019s internal representation stays fully encapsulated.',
  analogy:
    'A video game "save file": the game itself decides what state gets written into the save file and how to load it back. The console\u2019s file system just stores and retrieves that file byte-for-byte - it has no idea what a "health bar" or "inventory" even is.',
  whenToUse: [
    'You need to save and later restore an object\u2019s state (checkpoints, save points, drafts) without exposing its internal structure to whatever stores those snapshots.',
    'Direct field access from an external "history" object would break encapsulation or tie the snapshot format to internal implementation details.',
    'You want a small number of named, jump-to-any-point restore points, as opposed to strictly linear step-by-step undo (see Command for that case).',
  ],
  pros: [
    'Preserves encapsulation - the object being snapshotted is the only thing that reads/writes its own full state.',
    'Simplifies the originator by moving state-storage/history bookkeeping into a separate Caretaker.',
    'Supports restoring to any saved point, not just stepping backward one action at a time.',
  ],
  cons: [
    'Storing full snapshots can use significant memory if the object\u2019s state is large and checkpoints are frequent.',
    'The caretaker needs to manage the memento list\u2019s lifecycle (expiring old checkpoints, etc.) itself.',
  ],
  structure: {
    nodes: [
      { id: 'caretaker', label: 'History (caretaker)', role: 'concrete', sub: '- checkpoints[]' },
      { id: 'originator', label: 'Document (originator)', role: 'concrete', sub: '+save()\n+restore()' },
      { id: 'memento', label: 'DocumentMemento', role: 'concrete', sub: '- content (opaque)' },
    ],
    edges: [
      { from: 'caretaker', to: 'memento', label: 'stores' },
      { from: 'originator', to: 'memento', label: 'creates / reads' },
    ],
  },
  structureNote:
    'History stores DocumentMemento objects but never calls getContent() itself or otherwise reaches into them - only Document (the originator) reads a memento\u2019s content, when restore() is called.',
  demoTitle: 'Save points for a tiny document editor',
  demoDescription:
    'Type a few snippets, save a checkpoint, keep typing, then restore an earlier checkpoint - the document\u2019s exact prior content comes back, snapshot by snapshot.',
  sourceFileName: 'pattern.js',
};
