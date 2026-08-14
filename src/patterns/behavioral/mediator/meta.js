export const meta = {
  number: 16,
  slug: 'mediator',
  title: 'Mediator',
  category: 'behavioral',
  tagline:
    'Reduce chaotic many-to-many dependencies between objects by forcing them to communicate through one mediator instead of directly.',
  problem:
    'In a chat room, if every User held direct references to every other User in order to message them, adding a participant means updating every existing participant\u2019s reference list, and the web of who-knows-who grows roughly with the square of the number of users - a tangled mess of direct, tightly-coupled connections.',
  solution:
    'Introduce a ChatRoomMediator that all users register with. A user only ever talks to the mediator (send(message, this)); the mediator decides how to route it, in this case to everyone else. Users never hold references to each other at all.',
  analogy:
    'Air traffic control: pilots don\u2019t coordinate directly with every other plane in the sky to avoid collisions - they all talk to one control tower, which has the full picture and routes instructions accordingly.',
  whenToUse: [
    'A group of objects communicate in complex, many-to-many ways that are hard to reuse independently because they\u2019re all tangled together.',
    'You want to add or remove participants without rewriting how the existing participants communicate.',
    'Coordination logic (who should hear about what) is complex enough to deserve its own dedicated place, rather than being smeared across every participant.',
  ],
  pros: [
    'Replaces many-to-many object coupling with one-to-many coupling to a single mediator.',
    'New participants can be added without modifying existing ones - they just register with the mediator.',
    'Centralizes coordination logic, making it easier to understand and change in one place.',
  ],
  cons: [
    'The mediator itself can turn into a "god object" that knows too much about every participant\u2019s behavior.',
    'Adds an indirection hop for what might otherwise be a simple direct call between two objects.',
  ],
  structure: {
    nodes: [
      { id: 'mediator', label: 'ChatRoomMediator', role: 'concrete', sub: '+send(msg, sender)' },
      { id: 'alice', label: 'User: Alice', role: 'concrete' },
      { id: 'bob', label: 'User: Bob', role: 'concrete' },
      { id: 'carol', label: 'User: Carol', role: 'concrete' },
    ],
    edges: [
      { from: 'alice', to: 'mediator', label: 'send()' },
      { from: 'mediator', to: 'bob', label: 'receive()' },
      { from: 'mediator', to: 'carol', label: 'receive()' },
    ],
  },
  structureNote:
    'Alice, Bob, and Carol each hold exactly one reference - to the mediator - instead of references to each other. All routing decisions live inside ChatRoomMediator.send(), not inside any User.',
  demoTitle: 'A chat room with zero direct user-to-user references',
  demoDescription:
    'Send a message as any user and watch it land in every other user\u2019s inbox - purely through the mediator, with no user ever holding a reference to another user.',
  sourceFileName: 'pattern.js',
};
