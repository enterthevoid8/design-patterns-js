export const meta = {
  number: 5,
  slug: 'prototype',
  title: 'Prototype',
  category: 'creational',
  tagline:
    'Copy existing objects without making your code depend on their concrete classes.',
  problem:
    'A drawing canvas holds Circles and Rectangles the user has already customized (position, color, size). "Duplicate this shape" needs to produce an independent copy with the same field values - but generic client code handling a mixed list of shapes shouldn\u2019t need a switch on the shape\u2019s class just to know how to copy it, and re-running the original constructor may not even be possible without knowing the exact arguments that built it.',
  solution:
    'Give every object a clone() method that copies itself using its own prototype and its own current field values, instead of the caller reconstructing it from scratch. A single implementation on a common base class can work for every subclass, because Object.create(Object.getPrototypeOf(this)) always produces an object of the *same* concrete class as `this`.',
  analogy:
    'A biological cell doesn\u2019t get built from a blueprint every time it reproduces - it copies itself directly, DNA and all. The new cell doesn\u2019t need external instructions describing how a cell "should" be built.',
  whenToUse: [
    'Objects need to be duplicated without coupling the calling code to their concrete classes.',
    'Constructing an object from scratch is more expensive than copying an already-configured instance.',
    'You want a palette of preconfigured "template" objects that callers spawn copies from, rather than configuring every new instance from zero.',
  ],
  pros: [
    'Clients can clone objects without knowing their concrete type.',
    'Avoids repeating complex initialization logic - copy an already-initialized object instead.',
    'Pairs naturally with a prototype registry of ready-made presets.',
  ],
  cons: [
    'Cloning objects with circular references or complex nested state requires careful (deep vs shallow) copy logic.',
    'Every class in the hierarchy has to support cloning correctly, including any new subclasses added later.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'shape', label: 'Shape', role: 'interface', sub: '+clone()' },
      { id: 'circle', label: 'Circle', role: 'concrete' },
      { id: 'rect', label: 'Rectangle', role: 'concrete' },
    ],
    edges: [
      { from: 'client', to: 'shape', label: 'shape.clone()' },
      { from: 'circle', to: 'shape', label: 'extends', dashed: true },
      { from: 'rect', to: 'shape', label: 'extends', dashed: true },
    ],
  },
  structureNote:
    'The Client calls clone() through the shared Shape interface without ever checking "is this a Circle or a Rectangle?" - the object clones itself into an instance of its own concrete class.',
  demoTitle: 'Cloning shapes on a tiny canvas',
  demoDescription:
    'Each shape below can clone itself via shape.clone() with zero knowledge, on the caller\u2019s part, of whether it is a Circle or a Rectangle. The registry buttons spawn fresh copies of two pre-configured "template" prototypes.',
  sourceFileName: 'pattern.js',
};
