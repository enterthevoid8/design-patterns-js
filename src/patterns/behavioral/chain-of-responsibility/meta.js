export const meta = {
  number: 13,
  slug: 'chain-of-responsibility',
  title: 'Chain of Responsibility',
  category: 'behavioral',
  tagline:
    'Pass a request along a chain of handlers until one of them handles it, without the sender needing to know which one will.',
  problem:
    'Support tickets vary wildly in difficulty. Hard-coding "if severity is low, call Level1; else if medium, call Level2; else call Manager" inside every place a ticket gets submitted couples all of that call-site code to the full escalation policy, and that policy has to be duplicated (and kept in sync) everywhere tickets come in.',
  solution:
    'Give every handler the same interface and a reference to the "next" handler. Each one either resolves the request or forwards it along; the caller just calls handle() on the first handler in the chain and never needs to know how many handlers exist, what order they run in, or which one ultimately resolves the request.',
  analogy:
    'Passing a question up a chain of command at work: you ask your teammate, who answers it if they can, and if not passes it to the team lead, who passes it to the manager - you only ever asked one person, and the routing happened without your involvement.',
  whenToUse: [
    'More than one object might handle a request, and the handler shouldn\u2019t be hard-coded at the call site.',
    'You want to issue a request without specifying the receiver explicitly, letting the chain figure out who (if anyone) handles it.',
    'The set of handlers, or their order, needs to change at runtime without touching calling code.',
  ],
  pros: [
    'Decouples the sender of a request from the (possibly many) objects that might handle it.',
    'Adding, removing, or reordering handlers doesn\u2019t require touching the code that issues requests.',
    'Each handler has a single, focused responsibility.',
  ],
  cons: [
    'A request can fall through the entire chain unhandled if it\u2019s built or wired incorrectly - worth an explicit fallback.',
    'Long chains can make it harder to trace which handler actually processed a given request without extra logging.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'l1', label: 'Level1Support', role: 'concrete', sub: '- next: Handler' },
      { id: 'l2', label: 'Level2Support', role: 'concrete' },
      { id: 'mgr', label: 'ManagerSupport', role: 'concrete' },
    ],
    edges: [
      { from: 'client', to: 'l1', label: 'handle(ticket)' },
      { from: 'l1', to: 'l2', label: 'next' },
      { from: 'l2', to: 'mgr', label: 'next' },
    ],
  },
  structureNote:
    'The Client only ever holds a reference to the first handler. Every handler holds a reference to "next" and decides independently whether to resolve the request or forward it - the chain\u2019s length and order live entirely inside the handlers themselves.',
  demoTitle: 'Escalating a support ticket through a chain',
  demoDescription:
    'Raise the severity to watch the ticket travel further down the chain before something finally resolves it - or falls through entirely.',
  sourceFileName: 'pattern.js',
};
