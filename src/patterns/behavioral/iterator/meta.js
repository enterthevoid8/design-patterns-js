export const meta = {
  number: 15,
  slug: 'iterator',
  title: 'Iterator',
  category: 'behavioral',
  tagline:
    'Provide a way to access the elements of a collection sequentially without exposing its underlying representation.',
  problem:
    'A Playlist needs to be walked in more than one order - as-added, and shuffled - and callers shouldn\u2019t need direct access to its internal array to do either, nor should they have to re-implement shuffling logic themselves every time they want a random walk through the songs.',
  solution:
    'Give the collection a method that returns an iterator object - something that exposes next() and yields { value, done } pairs - for each traversal strategy it supports. Implementing Symbol.iterator additionally makes the collection a first-class JavaScript iterable, so `for...of` and the spread operator work on it without any special-casing.',
  analogy:
    'A tour guide walking a group through a museum: visitors don\u2019t need the building\u2019s floor plan to see every exhibit in order - they just follow the guide, who could just as easily be running a themed side-tour (a "shuffled" route) instead of the standard one.',
  whenToUse: [
    'A collection needs to support more than one traversal order without leaking its internal storage.',
    'You want collections to work with `for...of`, spread syntax, or destructuring - i.e. to be first-class iterables.',
    'You want to traverse a collection lazily, one element at a time, without materializing the whole traversal order up front.',
  ],
  pros: [
    'Decouples traversal logic from the collection\u2019s internal storage structure.',
    'Multiple, independent iterators over the same collection can be in progress at once.',
    'Implementing Symbol.iterator plugs a custom collection into every JS language feature that expects an iterable.',
  ],
  cons: [
    'Overkill for simple arrays that are only ever walked one obvious way - native array iteration already covers that.',
    'Some custom iteration strategies (like true streaming/lazy shuffling) require careful state management inside the iterator itself.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'aggregate', label: 'Playlist', role: 'concrete', sub: '+[Symbol.iterator]()' },
      { id: 'iterator', label: 'Iterator', role: 'interface', sub: '+next()' },
      { id: 'concreteIt', label: 'ShuffledIterator', role: 'concrete' },
    ],
    edges: [
      { from: 'client', to: 'aggregate', label: 'iterates' },
      { from: 'aggregate', to: 'iterator', label: 'creates' },
      { from: 'concreteIt', to: 'iterator', label: 'implements', dashed: true },
    ],
  },
  structureNote:
    'Playlist never exposes its internal songs array to the Client. It only ever hands back an Iterator object, and the Client advances through the collection purely by calling next() on that object.',
  demoTitle: 'Walking a playlist two different ways',
  demoDescription:
    'Both traversal modes return an object honoring the same next() protocol - "for...of" and manual .next() calls both work identically regardless of which concrete iterator is underneath.',
  sourceFileName: 'pattern.js',
};
