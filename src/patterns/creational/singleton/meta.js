export const meta = {
  number: 1,
  slug: 'singleton',
  title: 'Singleton',
  category: 'creational',
  tagline:
    'Guarantee a class has exactly one instance and provide one well-known, global point of access to it.',
  problem:
    'Some objects genuinely need to be singular for the program to make sense: a single shared configuration, a single connection pool, a single application logger. Left uncontrolled, any module can call "new" on the class and quietly create a second instance with its own private state, and the two copies drift apart - one hears updates the other never sees.',
  solution:
    'Make the constructor unable to hand out a second, independent instance: the first call builds and caches the object, and every later attempt to obtain one - whether through a dedicated getInstance() accessor or even a bare "new" - is redirected to that same cached object.',
  analogy:
    'A government has exactly one national mint. Any office that needs currency printed goes through that same mint rather than standing up its own printing press; that\u2019s what keeps the currency trustworthy.',
  whenToUse: [
    'Exactly one instance must coordinate actions across the whole app (loggers, config stores, connection pools).',
    'You need stricter control over global state than a plain module-level variable gives you (lazy init, controlled reset for tests, subclassing).',
    'Multiple parts of the codebase must observe the exact same mutable state, not independent copies of it.',
  ],
  pros: [
    'Guarantees a single, consistent source of truth for the state it wraps.',
    'Lazy initialization - the instance is only built when first needed.',
    'One well-known access point instead of state passed through every layer of the call stack.',
  ],
  cons: [
    'Introduces global state, which makes unit tests order-dependent unless you add a reset hook.',
    'Violates the single-responsibility principle a little: the class manages both its own logic and its own lifecycle.',
    'Hides a dependency - code that calls getInstance() looks pure but secretly depends on shared mutable state.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'singleton', label: 'Logger', role: 'concrete', sub: '-instance: Logger\n+getInstance()' },
    ],
    edges: [{ from: 'client', to: 'singleton', label: 'getInstance()' }],
  },
  structureNote:
    'The Client never calls "new" and expects a fresh object. It always asks the class itself for "the" instance, and the class is the only thing that knows whether that means constructing one or handing back the cached one.',
  demoTitle: 'A shared application Logger',
  demoDescription:
    'Three simulated modules (Auth, Payments, UI) each grab "their own" logger reference and log a message. Because Logger.getInstance() always returns the same object, all three entries land in one shared, chronological log - and the identity check proves it.',
  sourceFileName: 'pattern.js',
};
