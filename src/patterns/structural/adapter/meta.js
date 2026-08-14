export const meta = {
  number: 6,
  slug: 'adapter',
  title: 'Adapter',
  category: 'structural',
  tagline:
    'Convert the interface of a class into another interface clients expect, letting incompatible pieces work together.',
  problem:
    'A Stripe-style SDK expects charge(amountInCents, currency); a PayPal-style SDK expects makePayment({ total, currency }). Checkout code that has to know both shapes ends up littered with gateway-specific branches, and adding a third gateway means touching that branching logic all over again.',
  solution:
    'Define one target interface the application actually wants (PaymentProcessor.pay(amount, currency)), and write one small Adapter per third-party client that translates calls into whatever that client actually expects. Checkout code depends only on the target interface, forever.',
  analogy:
    'A travel power plug adapter doesn\u2019t change what your laptop charger does - it just changes the shape of the plug so a US charger can go into a UK wall socket without either side needing to be redesigned.',
  whenToUse: [
    'You want to use an existing class, but its interface doesn\u2019t match what the rest of your code expects.',
    'You need several existing subclasses/SDKs to work through one interface, and can\u2019t modify their source.',
    'You are integrating a third-party library and don\u2019t want its API shape to leak into your application\u2019s core logic.',
  ],
  pros: [
    'Lets incompatible interfaces collaborate without modifying either side.',
    'Keeps single responsibility: the translation logic lives in one place, separate from business logic.',
    'New third-party integrations only require a new Adapter, not changes to existing client code.',
  ],
  cons: [
    'Adds an extra layer of indirection and a class per adapted interface.',
    'If overused for things that aren\u2019t really "foreign" interfaces, it just adds needless wrapping.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Checkout (client)', role: 'client' },
      { id: 'target', label: 'PaymentProcessor', role: 'interface', sub: '+pay(amount, currency)' },
      { id: 'adapter', label: 'StripeAdapter', role: 'concrete' },
      { id: 'adaptee', label: 'StripeClient', role: 'concrete', sub: '+charge(cents, cur)' },
    ],
    edges: [
      { from: 'client', to: 'target', label: 'uses' },
      { from: 'adapter', to: 'target', label: 'implements', dashed: true },
      { from: 'adapter', to: 'adaptee', label: 'wraps' },
    ],
  },
  structureNote:
    'StripeAdapter implements the interface the client already expects (PaymentProcessor) while internally holding and translating calls to the unmodified, incompatible StripeClient (the "adaptee").',
  demoTitle: 'One checkout call, two incompatible gateways',
  demoDescription:
    'Switching gateways swaps StripeAdapter for PayPalAdapter, but the checkout call site below never changes: it always calls processor.pay(amount, currency).',
  sourceFileName: 'pattern.js',
};
