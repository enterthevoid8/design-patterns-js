export const meta = {
  number: 7,
  slug: 'bridge',
  title: 'Bridge',
  category: 'structural',
  tagline:
    'Split a class hierarchy into two independent hierarchies - abstraction and implementation - that can each grow without touching the other.',
  problem:
    'A remote control comes in Basic and Advanced flavors, and needs to work with a TV, a Radio, and future devices. Modeling this with inheritance alone (BasicTVRemote, AdvancedTVRemote, BasicRadioRemote, AdvancedRadioRemote...) creates one class per *combination* of remote type and device type - a grid that grows multiplicatively every time either axis gains a new member.',
  solution:
    'Separate "what the user presses" (RemoteControl, the abstraction) from "what actually changes hardware state" (Device, the implementor), and connect them with a plain object reference instead of inheritance. Add a new remote type by subclassing RemoteControl; add a new device by subclassing Device - neither addition requires touching the other hierarchy.',
  analogy:
    'A universal TV remote and the TV itself communicate over one shared infrared protocol. You can buy a fancier remote or a different TV brand independently - as long as both honor that shared "bridge," they still work together.',
  whenToUse: [
    'You have two (or more) independent dimensions along which a class needs to vary, and inheritance alone would multiply combinations.',
    'You want to swap implementations at runtime (assign a different Device to the same remote instance).',
    'You want changes to platform-specific code (implementor) to never ripple into higher-level, user-facing code (abstraction), or vice versa.',
  ],
  pros: [
    'Abstraction and implementation can each evolve and be extended independently.',
    'Avoids a combinatorial explosion of subclasses for every abstraction/implementation pairing.',
    'Implementation can be swapped at runtime since it\u2019s held by reference, not baked in via inheritance.',
  ],
  cons: [
    'Adds indirection that can feel unnecessary if you only ever expect one implementation.',
    'Requires identifying the right two axes to split up front - retrofitting Bridge onto a tangled hierarchy later is harder than designing it in from the start.',
  ],
  structure: {
    nodes: [
      { id: 'remote', label: 'RemoteControl', role: 'concrete', sub: '- device: Device' },
      { id: 'advRemote', label: 'AdvancedRemoteControl', role: 'concrete' },
      { id: 'device', label: 'Device', role: 'interface', sub: '+turnOn()\n+setVolume()' },
      { id: 'tv', label: 'TV', role: 'concrete' },
      { id: 'radio', label: 'Radio', role: 'concrete' },
    ],
    edges: [
      { from: 'advRemote', to: 'remote', label: 'extends', dashed: true },
      { from: 'remote', to: 'device', label: 'holds a' },
      { from: 'tv', to: 'device', label: 'implements', dashed: true },
      { from: 'radio', to: 'device', label: 'implements', dashed: true },
    ],
  },
  structureNote:
    'RemoteControl "holds a" Device by reference rather than extending it - that reference is the bridge. AdvancedRemoteControl extends the abstraction side only; TV and Radio extend the implementor side only. Neither hierarchy needs to know the other exists beyond the Device interface.',
  demoTitle: 'One remote hierarchy, one device hierarchy, mixed freely',
  demoDescription:
    'Pick any Device and any RemoteControl independently - every combination works without a dedicated class for that pairing.',
  sourceFileName: 'pattern.js',
};
