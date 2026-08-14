export const meta = {
  number: 20,
  slug: 'strategy',
  title: 'Strategy',
  category: 'behavioral',
  tagline:
    'Define a family of interchangeable algorithms, encapsulate each one, and let the algorithm vary independently of the code that uses it.',
  problem:
    'A trip planner needs to compute routes several genuinely different ways - fastest, shortest, scenic - each with its own distance/speed math. Writing one plan() method with an if/else per route type means that method grows every time a new route style is added, and testing one algorithm in isolation means wading through all the others.',
  solution:
    'Extract each algorithm into its own class implementing a common interface (calculate()), and have TripPlanner simply hold a reference to "the current strategy" and delegate to it. Swapping algorithms - even at runtime - is just reassigning that one reference; TripPlanner\u2019s own code never has to change.',
  analogy:
    'Choosing how to get to the airport - drive, taxi, or train - is the same underlying goal ("get to the airport") carried out by completely different, swappable means. You pick the strategy based on today\u2019s conditions without redefining what "getting to the airport" means.',
  whenToUse: [
    'You have several variants of an algorithm and need to switch between them, possibly at runtime.',
    'A class has a bulky conditional that switches between related behaviors based on a flag or type field.',
    'You want to isolate an algorithm\u2019s implementation details from the code that merely uses it, so each can vary and be tested independently.',
  ],
  pros: [
    'Swaps algorithms at runtime without touching the code that uses them.',
    'Each algorithm is isolated, independently testable, and easy to reason about on its own.',
    'Replaces conditional logic for selecting behavior with clean, explicit objects.',
  ],
  cons: [
    'Adds a class per algorithm variant, which is unnecessary overhead if you only ever have one or two simple options that rarely change.',
    'Clients need to be aware of the different strategies in order to pick the right one.',
  ],
  structure: {
    nodes: [
      { id: 'context', label: 'TripPlanner (context)', role: 'concrete', sub: '- strategy: RouteStrategy' },
      { id: 'strategy', label: 'RouteStrategy', role: 'interface', sub: '+calculate()' },
      { id: 'fastest', label: 'FastestRoute', role: 'concrete' },
      { id: 'scenic', label: 'ScenicRoute', role: 'concrete' },
    ],
    edges: [
      { from: 'context', to: 'strategy', label: 'delegates to' },
      { from: 'fastest', to: 'strategy', label: 'implements', dashed: true },
      { from: 'scenic', to: 'strategy', label: 'implements', dashed: true },
    ],
  },
  structureNote:
    'TripPlanner holds exactly one RouteStrategy reference at a time and calls calculate() on it. Which concrete strategy that reference points to can change at any moment via setStrategy(), without TripPlanner\u2019s own code changing at all.',
  demoTitle: 'Swapping route-planning algorithms on one planner',
  demoDescription:
    'Change the strategy dropdown and watch the exact same planner.plan(distance) call produce a completely different result, computed by a different algorithm class underneath.',
  sourceFileName: 'pattern.js',
};
