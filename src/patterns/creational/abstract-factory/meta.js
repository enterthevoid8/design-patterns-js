export const meta = {
  number: 3,
  slug: 'abstract-factory',
  title: 'Abstract Factory',
  category: 'creational',
  tagline:
    'Produce families of related objects without specifying their concrete classes, so the family always stays consistent.',
  problem:
    'A design system ships a Light and a Dark visual family. If Button and Checkbox are each instantiated independently based on a scattered theme flag, it becomes easy for one part of a screen to end up Light and another Dark - a subtly broken family of widgets that individually look fine but were never designed to combine.',
  solution:
    'Wrap each family behind one factory object that exposes a method per product (createButton, createCheckbox, ...). Client code asks the factory for widgets and never instantiates LightButton or DarkCheckbox directly, so whichever factory is selected, every widget it returns is guaranteed to belong to that same family.',
  analogy:
    'A furniture catalog sells "Scandinavian" and "Industrial" collections. Order a chair and a table from the Scandinavian catalog and they are guaranteed to match - you never end up with a Scandinavian chair next to an Industrial table because you always order from one catalog at a time.',
  whenToUse: [
    'Your system needs to stay agnostic about how its products are created, composed, and represented across more than one related product.',
    'You have multiple families of related products (themes, OS-specific widget sets, database drivers) and must guarantee objects from one family are never mixed with another.',
    'You want to swap an entire product family at runtime or via configuration with a single change.',
  ],
  pros: [
    'Guarantees products from the same factory are compatible with each other.',
    'Isolates concrete classes from the client - client code only depends on the abstract interfaces.',
    'Adding a whole new family (e.g. a "High Contrast" theme) means adding one new factory class.',
  ],
  cons: [
    'Adding a brand-new *kind* of product (e.g. a Slider, on top of Button/Checkbox) means editing the abstract factory interface and every concrete factory - the opposite trade-off from Factory Method.',
    'More upfront classes and indirection than simply instantiating what you need directly.',
  ],
  structure: {
    nodes: [
      { id: 'client', label: 'Client', role: 'client' },
      { id: 'factory', label: 'UIThemeFactory', role: 'interface', sub: '+createButton()\n+createCheckbox()' },
      { id: 'lightFactory', label: 'LightThemeFactory', role: 'concrete' },
      { id: 'button', label: 'Button', role: 'interface' },
      { id: 'checkbox', label: 'Checkbox', role: 'interface' },
      { id: 'lightButton', label: 'LightButton', role: 'concrete' },
    ],
    edges: [
      { from: 'client', to: 'factory', label: 'uses' },
      { from: 'lightFactory', to: 'factory', label: 'implements', dashed: true },
      { from: 'lightButton', to: 'button', label: 'implements', dashed: true },
      { from: 'lightFactory', to: 'lightButton', label: 'creates' },
      { from: 'factory', to: 'button', label: 'declares' },
      { from: 'factory', to: 'checkbox', label: 'declares' },
    ],
  },
  structureNote:
    'The Client depends only on the abstract UIThemeFactory, Button, and Checkbox interfaces (dashed boxes). Swap LightThemeFactory for DarkThemeFactory and every concrete class the client ends up touching changes together, without a single line of client code being edited.',
  demoTitle: 'A theme factory producing a matched Button + Checkbox',
  demoDescription:
    'Switching the family dropdown swaps the concrete factory. Client code always calls the same two methods, so the Button and Checkbox you see are always drawn from one consistent family.',
  sourceFileName: 'pattern.js',
};
