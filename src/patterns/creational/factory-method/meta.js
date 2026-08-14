export const meta = {
  number: 2,
  slug: 'factory-method',
  title: 'Factory Method',
  category: 'creational',
  tagline:
    'Define an interface for creating an object, but let subclasses decide which concrete class to instantiate.',
  problem:
    'A NotificationService needs to send Email, SMS, and Push messages today, and will likely need Slack or WhatsApp tomorrow. If the sending code contains a long if/else or switch over notification type every time it needs to build one, that branch has to be edited - and re-tested - every single time a new channel is added.',
  solution:
    'Pull the "which concrete class do I build" decision into its own overridable method - the factory method - and put it on a base Creator class. The rest of the workflow (notify()) is written once against the abstract Notification interface and never needs to change; adding a channel means adding one new subclass, not touching existing code.',
  analogy:
    'A logistics company\u2019s core "deliver package" workflow never changes, but a TruckLogistics subclass hands out trucks and a ShipLogistics subclass hands out ships - each overrides only the one step that decides the vehicle.',
  whenToUse: [
    'A class cannot anticipate which concrete class of object it will need to create ahead of time.',
    'You want to let a library or framework user extend which components it produces internally.',
    'You are consolidating an if/else or switch that branches purely to decide which class to "new" up.',
  ],
  pros: [
    'Eliminates tight coupling between the creator and one specific concrete product.',
    'Adding a new product/creator pair means adding a class, not editing existing code (Open/Closed Principle).',
    'Centralizes product-creation logic that would otherwise be duplicated across the codebase.',
  ],
  cons: [
    'Introduces a parallel hierarchy of Creator subclasses that mirrors the Product hierarchy.',
    'Can feel like overkill if you only ever expect one or two product types.',
  ],
  structure: {
    nodes: [
      { id: 'creator', label: 'NotifierCreator', role: 'interface', sub: '+notify()\n+createNotification()' },
      { id: 'emailCreator', label: 'EmailNotifierCreator', role: 'concrete' },
      { id: 'product', label: 'Notification', role: 'interface', sub: '+send()' },
      { id: 'emailProduct', label: 'EmailNotification', role: 'concrete' },
    ],
    edges: [
      { from: 'emailCreator', to: 'creator', label: 'extends', dashed: true },
      { from: 'emailProduct', to: 'product', label: 'extends', dashed: true },
      { from: 'emailCreator', to: 'emailProduct', label: 'creates' },
      { from: 'creator', to: 'product', label: 'uses' },
    ],
  },
  structureNote:
    'NotifierCreator.notify() is written once, entirely against the abstract Notification interface. Each concrete creator (Email/SMS/Push) only supplies createNotification() - the one line of "new SomeConcreteProduct()" - so the invariant workflow and the variable product choice are cleanly separated.',
  demoTitle: 'Multi-channel notification sender',
  demoDescription:
    'Pick a channel and hit send: the client code below only ever calls creator.notify(message) - it never imports or branches on EmailNotification/SMSNotification/PushNotification directly.',
  sourceFileName: 'pattern.js',
};
