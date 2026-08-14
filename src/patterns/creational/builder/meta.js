export const meta = {
  number: 4,
  slug: 'builder',
  title: 'Builder',
  category: 'creational',
  tagline:
    'Construct complex objects step by step, so the same construction process can produce different representations.',
  problem:
    'A Pizza has many optional, independent settings - size, crust, sauce, a variable-length topping list, cheese level - and more may be added later (extra crust flavor, allergy notes...). A constructor that accepts every option positionally becomes an unreadable, error-prone wall of arguments, most of them defaulted or skipped on any given call.',
  solution:
    'Move construction into a dedicated Builder object with one small, chainable method per setting (setSize, addTopping, ...), each returning `this` so calls read as a fluent sentence. An optional Director class can encode common recipes (a "Margherita" or "Meat Feast") on top of the same builder, without the builder needing to know about "recipes" at all.',
  analogy:
    'Ordering a custom sandwich at a deli counter: you don\u2019t specify bread, protein, three sauces and five toppings all at once through some form - you build it step by step, and the same counter can also just hand you a pre-defined "Number 4" combo.',
  whenToUse: [
    'An object requires many optional parameters or a specific multi-step construction sequence.',
    'You want the exact same construction process to be reusable for producing several different final representations (e.g. a document Builder that can emit a plain object, HTML, or Markdown).',
    'You want to isolate complex assembly logic out of the object\u2019s own constructor.',
  ],
  pros: [
    'Removes telescoping constructors and optional-argument soup.',
    'Construction steps can be called selectively and in a readable order.',
    'A Director can encapsulate and reuse common construction recipes without duplicating step logic.',
  ],
  cons: [
    'Introduces an extra Builder class for what might otherwise be a plain object literal.',
    'Overkill for simple objects with few, always-required fields.',
  ],
  structure: {
    nodes: [
      { id: 'director', label: 'PizzaDirector', role: 'concrete', sub: '+margherita()\n+meatFeast()' },
      { id: 'builder', label: 'PizzaBuilder', role: 'concrete', sub: '+setSize()\n+addTopping()\n+build()' },
      { id: 'product', label: 'Pizza', role: 'concrete' },
    ],
    edges: [
      { from: 'director', to: 'builder', label: 'directs' },
      { from: 'builder', to: 'product', label: 'builds' },
    ],
  },
  structureNote:
    'PizzaDirector knows *which* steps to call and in what order for a named recipe, but it never touches Pizza\u2019s fields directly - only PizzaBuilder does that, one chainable method at a time, ending in build().',
  demoTitle: 'A step-by-step pizza order builder',
  demoDescription:
    'Every control on the left/right feeds into the same fluent PizzaBuilder chain. The two "Director" buttons show the same builder driven by a pre-programmed recipe instead of manual clicks.',
  sourceFileName: 'pattern.js',
};
