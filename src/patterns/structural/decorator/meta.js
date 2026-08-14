export const meta = {
  number: 9,
  slug: 'decorator',
  title: 'Decorator',
  category: 'structural',
  tagline:
    'Attach new behavior to an object dynamically by wrapping it, without altering its class or affecting other instances.',
  problem:
    'A Coffee can optionally get Milk, Sugar, and/or Whip, in any combination, and menus keep growing. Subclassing every combination (MilkCoffee, SugarCoffee, MilkSugarCoffee, MilkWhipCoffee...) grows combinatorially with each new add-on, and every combination has to be a real, separately-defined class.',
  solution:
    'Make each add-on a small wrapper (Decorator) that holds a reference to the Beverage it wraps and adds its own cost/description on top of whatever that inner beverage already reports. Stacking decorators - new WithSugar(new WithMilk(new Coffee())) - builds any combination on the fly, with no combination needing its own dedicated class.',
  analogy:
    'Layering clothing for cold weather: a base layer, then a sweater, then a coat, each one wrapping the last and adding its own warmth - you don\u2019t need a single "sweater-coat-and-base-layer garment" sewn as one piece to get that effect.',
  whenToUse: [
    'You need to add responsibilities to individual objects at runtime, without affecting other instances of the same class.',
    'Subclassing to get every needed combination of behavior would explode into too many classes.',
    'You want to add/remove behaviors dynamically rather than fixing them at compile time via inheritance.',
  ],
  pros: [
    'Behaviors can be mixed and matched at runtime, in any combination and order.',
    'Avoids a rigid, combinatorial subclass hierarchy for every possible feature combination.',
    'Each decorator has a single, focused responsibility.',
  ],
  cons: [
    'A long decorator chain can be harder to debug than one flat class - behavior is spread across many small wrapper objects.',
    'Decorators must share a compatible interface with what they wrap, which constrains their design.',
  ],
  structure: {
    nodes: [
      { id: 'beverage', label: 'Beverage', role: 'interface', sub: '+cost()\n+describe()' },
      { id: 'coffee', label: 'Coffee', role: 'concrete' },
      { id: 'decorator', label: 'BeverageDecorator', role: 'interface', sub: '- beverage: Beverage' },
      { id: 'milk', label: 'WithMilk', role: 'concrete' },
    ],
    edges: [
      { from: 'coffee', to: 'beverage', label: 'implements', dashed: true },
      { from: 'decorator', to: 'beverage', label: 'implements', dashed: true },
      { from: 'decorator', to: 'beverage', label: 'wraps a' },
      { from: 'milk', to: 'decorator', label: 'extends', dashed: true },
    ],
  },
  structureNote:
    'BeverageDecorator both implements Beverage *and* holds a reference to a wrapped Beverage - which is itself allowed to be another decorator. That self-referential wrapping is what lets decorators stack arbitrarily deep.',
  demoTitle: 'Building a coffee order from stacked decorators',
  demoDescription:
    'Toggle add-ons to rebuild new Coffee() wrapped in a fresh chain of WithMilk/WithSugar/WithWhip decorators - watch cost() and describe() update through the whole chain.',
  sourceFileName: 'pattern.js',
};
