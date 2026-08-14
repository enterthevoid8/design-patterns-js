export const meta = {
  number: 12,
  slug: 'proxy',
  title: 'Proxy',
  category: 'structural',
  tagline:
    'Provide a stand-in for another object that controls access to it - deferring cost, adding caching, or enforcing permissions.',
  problem:
    'Two very different problems share one shape: (1) constructing a "real" object is expensive (decoding a large image) and shouldn\u2019t happen until it\u2019s actually needed; (2) a sensitive operation (deleting a user) must only run for callers with the right permissions, and that check shouldn\u2019t be scattered across every call site.',
  solution:
    'Insert a Proxy that implements the exact same interface as the real object. An ImageProxy defers building the real, expensive RealImage until render() is first called, then caches it. A ProtectedUserAccountService checks the caller\u2019s role before ever forwarding the call to the real UserAccountService. In both cases, calling code doesn\u2019t know or care that it\u2019s talking to a proxy instead of the real thing.',
  analogy:
    'A building receptionist is a proxy for the executives upstairs: they check your ID and purpose before letting you through (protection), and they can tell you "she\u2019s not available" without you ever needing to physically go find out (deferred/virtual access) - visitors interact with the same "front desk" interface either way.',
  whenToUse: [
    'Virtual proxy: object creation is expensive and should be deferred until first real use (lazy loading).',
    'Protection proxy: access to an operation needs to be gated by permissions/roles without scattering checks through business logic.',
    'Caching proxy: repeated calls with the same inputs should reuse a previous expensive result.',
    'Remote proxy: a local object stands in for something that actually lives across a network boundary.',
  ],
  pros: [
    'Controls access to the real object without the real object needing to know anything about that control.',
    'Virtual proxies can improve performance by deferring or caching expensive work.',
    'Protection proxies centralize access rules in one place instead of duplicating checks at every call site.',
  ],
  cons: [
    'Adds an extra layer between client and real object, which is one more place a bug or performance issue can hide.',
    'Response can be delayed on first access if the proxy is doing lazy initialization (by design, but worth remembering).',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'subject', label: 'Subject (interface)', role: 'interface', sub: '+render() / +deleteUser()' },
      { id: 'proxy', label: 'ImageProxy', role: 'concrete', sub: '- realImage: RealImage' },
      { id: 'real', label: 'RealImage', role: 'concrete' },
    ],
    edges: [
      { from: 'client', to: 'subject', label: 'calls' },
      { from: 'proxy', to: 'subject', label: 'implements', dashed: true },
      { from: 'real', to: 'subject', label: 'implements', dashed: true },
      { from: 'proxy', to: 'real', label: 'controls access to' },
    ],
  },
  structureNote:
    'The Client only ever sees the shared Subject interface. ImageProxy decides *when* (or whether) to create and delegate to the real RealImage; ProtectedUserAccountService (not pictured, same shape) decides *whether* to delegate at all.',
  demoTitle: 'A virtual proxy and a protection proxy, side by side',
  demoDescription:
    'Loading an image only constructs the "expensive" RealImage on first render() - later clicks reuse the cached instance. The role selector shows a protection proxy rejecting an unauthorized deleteUser() call before it ever reaches the real service.',
  sourceFileName: 'pattern.js',
};
