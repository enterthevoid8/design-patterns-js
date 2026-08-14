export const meta = {
  number: 22,
  slug: 'visitor',
  title: 'Visitor',
  category: 'behavioral',
  tagline:
    'Separate an algorithm from the objects it operates on, so new operations can be added without modifying those objects\u2019 classes.',
  problem:
    'A cart holds Book, Electronics, and Grocery items, and the app keeps needing new cross-cutting operations on them - tax-adjusted pricing, shipping weight, receipt formatting, and more to come. Adding each new operation as a method directly on Book/Electronics/Grocery means editing all three classes, every time, for every new operation - even ones that have nothing to do with each other.',
  solution:
    'Move each operation into its own Visitor class with one method per item type (visitBook, visitElectronics, visitGrocery). Every item exposes exactly one method, accept(visitor), which calls back the matching method on whichever visitor it\u2019s handed ("double dispatch"). Adding an operation means writing one new Visitor class; the item classes never change again.',
  analogy:
    'A tax auditor, a home appraiser, and an insurance adjuster all "visit" the same house, but each looks at it through a completely different lens and produces a completely different report - the house itself doesn\u2019t need a built-in method for every possible kind of visitor who might ever inspect it.',
  whenToUse: [
    'You need to perform several unrelated operations across a fixed set of classes, and expect to add more operations over time.',
    'You want new operations to be addable without modifying the classes they operate on (Open/Closed Principle).',
    'The object structure being visited is relatively stable, even though the operations performed on it keep growing.',
  ],
  pros: [
    'Adding a new operation costs one new class, with zero changes to the visited classes.',
    'Related operation logic for all types is gathered together in one visitor, instead of scattered across many item classes.',
    'Keeps unrelated concerns (pricing vs. shipping vs. formatting) cleanly separated from each other.',
  ],
  cons: [
    'Adding a new *item type* (rather than a new operation) requires updating every existing visitor with a new visit method - the inverse trade-off from just adding methods directly.',
    'Requires a double-dispatch accept() method on every visited class, which is an unusual pattern to newcomers.',
  ],
  structure: {
    nodes: [
      { id: 'element', label: 'CartItem', role: 'interface', sub: '+accept(visitor)' },
      { id: 'book', label: 'Book', role: 'concrete' },
      { id: 'visitor', label: 'Visitor', role: 'interface', sub: '+visitBook()\n+visitElectronics()' },
      { id: 'priceVisitor', label: 'PriceVisitor', role: 'concrete' },
    ],
    edges: [
      { from: 'book', to: 'element', label: 'implements', dashed: true },
      { from: 'book', to: 'visitor', label: 'accept(v) calls back' },
      { from: 'priceVisitor', to: 'visitor', label: 'implements', dashed: true },
    ],
  },
  structureNote:
    'Book.accept(visitor) calls visitor.visitBook(this) - the item picks the correct visitor method for its own type ("double dispatch"), so the visitor never needs an "is this a Book or Electronics?" check of its own.',
  demoTitle: 'Applying different operations to the same cart',
  demoDescription:
    'Swap the visitor and watch entirely different results come back from the exact same cart items - none of which needed to change to support the new operation.',
  sourceFileName: 'pattern.js',
};
