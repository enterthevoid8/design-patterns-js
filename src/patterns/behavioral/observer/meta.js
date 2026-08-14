export const meta = {
  number: 18,
  slug: 'observer',
  title: 'Observer',
  category: 'behavioral',
  tagline:
    'Define a one-to-many dependency so that when one object changes state, every dependent is notified automatically.',
  problem:
    'A live stock price needs to drive several independent UI widgets - a price readout, a history log, a high/low alert - each maintained by different parts of the app. Having StockTicker directly call methods on PriceReadout, HistoryLog, and AlertBanner would hard-wire it to every current (and future) widget, and adding a new widget would mean editing the ticker itself.',
  solution:
    'Let widgets subscribe to the ticker with a common update() callback. StockTicker.notify() just loops over whoever is currently subscribed and calls update() - it has no idea how many observers exist, what they do with the data, or whether they\u2019re UI widgets at all.',
  analogy:
    'A magazine subscription: the publisher doesn\u2019t maintain a hardcoded list of "Alice", "Bob", "Carol" - it maintains a subscriber list, and mails every current subscriber the new issue. Anyone can subscribe or unsubscribe without the publisher\u2019s printing process changing at all.',
  whenToUse: [
    'Changes to one object need to automatically propagate to an open-ended, possibly-changing set of other objects.',
    'You want to decouple the object holding state from the (possibly many) objects reacting to its changes.',
    'The number and kind of dependents can vary at runtime, or aren\u2019t known when the subject is first written.',
  ],
  pros: [
    'Subject and observers are loosely coupled - the subject only depends on a common update() interface.',
    'Observers can be added or removed at runtime without touching the subject\u2019s code.',
    'Supports broadcasting one change to arbitrarily many interested parties.',
  ],
  cons: [
    'Notification order between observers is usually undefined - don\u2019t rely on one observer running before another.',
    'Forgetting to unsubscribe can lead to memory leaks or observers reacting to a subject long after they should care.',
  ],
  structure: {
    nodes: [
      { id: 'subject', label: 'StockTicker (subject)', role: 'concrete', sub: '+subscribe()\n+notify()' },
      { id: 'observerIface', label: 'Observer', role: 'interface', sub: '+update(data)' },
      { id: 'obsA', label: 'Price readout', role: 'concrete' },
      { id: 'obsB', label: 'History log', role: 'concrete' },
    ],
    edges: [
      { from: 'subject', to: 'observerIface', label: 'notifies' },
      { from: 'obsA', to: 'observerIface', label: 'implements', dashed: true },
      { from: 'obsB', to: 'observerIface', label: 'implements', dashed: true },
    ],
  },
  structureNote:
    'StockTicker holds a list of Observer references and calls update() on each without knowing their concrete types. Any object that implements update() can subscribe - the subject\u2019s code never changes when a new kind of widget starts listening.',
  demoTitle: 'One ticker, independently subscribed widgets',
  demoDescription:
    'Tick the price and watch both widgets update from the same notify() call. Unsubscribe the history widget and it stops hearing about new ticks entirely, while the price readout keeps working unaffected.',
  sourceFileName: 'pattern.js',
};
