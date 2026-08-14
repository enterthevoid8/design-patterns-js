export const meta = {
  number: 19,
  slug: 'state',
  title: 'State',
  category: 'behavioral',
  tagline:
    'Let an object alter its behavior when its internal state changes, so it appears to change its class.',
  problem:
    'An Order\u2019s legal actions depend entirely on its current status - you can pay a Pending order but not a Shipped one, ship a Paid order but not a Cancelled one. Encoding this as conditionals scattered across Order (`if (this.status === "paid" && action === "ship") ... else if ...`) grows into a tangle that\u2019s easy to get subtly wrong as more statuses and transitions are added.',
  solution:
    'Give each status its own State class (PendingState, PaidState, ShippedState...) implementing the same interface (pay(), ship(), deliver(), cancel()). Order simply forwards every call to whichever state object it currently holds; that state object alone decides whether the action is legal, and if so, which state object comes next.',
  analogy:
    'A vending machine behaves completely differently depending on its current mode - "waiting for coins," "coin inserted," "dispensing" - the exact same button press does something different (or is rejected outright) depending on which mode it\u2019s in, without the machine needing one giant conditional to track all of that by hand.',
  whenToUse: [
    'An object\u2019s behavior depends on its state, and it must change behavior at runtime depending on that state.',
    'You have large conditional blocks that branch on a status/mode field, repeated across multiple methods.',
    'Transitions between states follow clear rules that are worth making explicit and centralizing, rather than scattering "is this allowed?" checks everywhere.',
  ],
  pros: [
    'Eliminates sprawling conditionals - each state\u2019s legal actions live only in that state\u2019s class.',
    'Adding a new state means adding a new class, without editing every existing state\u2019s logic.',
    'Makes illegal transitions fail loudly and consistently, from one place, instead of silently misbehaving.',
  ],
  cons: [
    'Introduces a class per state, which can be excessive for objects with only two or three simple states.',
    'State transition logic is now spread across multiple small classes rather than visible in one place at a glance.',
  ],
  structure: {
    nodes: [
      { id: 'context', label: 'Order (context)', role: 'concrete', sub: '- state: OrderState' },
      { id: 'state', label: 'OrderState', role: 'interface', sub: '+pay()\n+ship()' },
      { id: 'pending', label: 'PendingState', role: 'concrete' },
      { id: 'paid', label: 'PaidState', role: 'concrete' },
    ],
    edges: [
      { from: 'context', to: 'state', label: 'delegates to' },
      { from: 'pending', to: 'state', label: 'implements', dashed: true },
      { from: 'paid', to: 'state', label: 'implements', dashed: true },
      { from: 'pending', to: 'paid', label: 'transitions to' },
    ],
  },
  structureNote:
    'Order holds one OrderState reference and forwards every call to it. Each concrete state decides independently whether the call is legal, and if so, replaces Order\u2019s state reference with the next state object - the transition table lives entirely inside the states themselves.',
  demoTitle: 'An order that only allows legal transitions',
  demoDescription:
    'Try actions in different orders - illegal ones (like shipping a Pending order) throw, because PendingState simply never implements ship().',
  sourceFileName: 'pattern.js',
};
