export const meta = {
  number: 10,
  slug: 'facade',
  title: 'Facade',
  category: 'structural',
  tagline:
    'Provide a simple, unified interface to a complex subsystem of classes.',
  problem:
    'Placing an order really means: reserve inventory, charge a card, book a courier, and email a receipt - four subsystems, each with its own interface, called in a specific required sequence. If every "checkout" button, cron job, and admin tool that needs to place an order has to know and correctly replay that whole sequence, the ordering logic ends up duplicated - and inconsistently duplicated - across the codebase.',
  solution:
    'Wrap the four subsystems behind one OrderFacade with a single placeOrder() method that already knows the correct sequence. Every call site depends only on that one method; the subsystems, their interfaces, and their required order become an internal detail the facade owns.',
  analogy:
    'A car\u2019s ignition button is a facade over the fuel system, starter motor, ECU, and dozens of sensors - the driver presses one button and doesn\u2019t need to understand, or even know about, everything that happens underneath.',
  whenToUse: [
    'A workflow requires coordinating several subsystems in a specific order, and that coordination logic would otherwise be duplicated at every call site.',
    'You want to give client code a simple entry point into a complex or legacy set of subsystems without hiding those subsystems entirely (they\u2019re still directly reachable if truly needed).',
    'You\u2019re layering a new, cleaner API on top of an existing tangle of classes without rewriting them.',
  ],
  pros: [
    'Shields client code from subsystem complexity and internal call ordering.',
    'Centralizes coordination logic in one place instead of duplicating it at every call site.',
    'Subsystems can be refactored internally without breaking client code, as long as the facade\u2019s method signature stays stable.',
  ],
  cons: [
    'The facade can grow into a "god object" if it keeps absorbing unrelated responsibilities.',
    'It\u2019s an additional layer - for a simple, single subsystem call, a facade is unnecessary overhead.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'facade', label: 'OrderFacade', role: 'concrete', sub: '+placeOrder()' },
      { id: 'inv', label: 'InventoryService', role: 'concrete' },
      { id: 'pay', label: 'PaymentService', role: 'concrete' },
      { id: 'ship', label: 'ShippingService', role: 'concrete' },
      { id: 'notif', label: 'NotificationService', role: 'concrete' },
    ],
    columns: 3,
    edges: [
      { from: 'client', to: 'facade', label: 'placeOrder()' },
      { from: 'facade', to: 'inv', label: '1. reserve' },
      { from: 'facade', to: 'pay', label: '2. charge' },
      { from: 'facade', to: 'ship', label: '3. book' },
      { from: 'facade', to: 'notif', label: '4. notify' },
    ],
  },
  structureNote:
    'The Client only ever sees OrderFacade. The four subsystem classes still exist as normal, independently callable classes underneath - the facade doesn\u2019t hide them from the rest of the codebase forever, it just spares most callers from needing to orchestrate them directly.',
  demoTitle: 'Placing an order through one facade call',
  demoDescription:
    'facade.placeOrder(order) drives all four subsystems, in the required order, from a single call. Watch the log to see the sequence the facade enforces underneath.',
  sourceFileName: 'pattern.js',
};
