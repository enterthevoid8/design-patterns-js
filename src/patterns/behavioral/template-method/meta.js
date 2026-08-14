export const meta = {
  number: 21,
  slug: 'template-method',
  title: 'Template Method',
  category: 'behavioral',
  tagline:
    'Define the skeleton of an algorithm in a base class, and let subclasses override specific steps without changing the overall structure.',
  problem:
    'Exporting a report as CSV, JSON, and HTML all share the exact same shape - build a header, format the data, build a footer - and only the formatting step genuinely differs. Writing three fully independent generate() methods duplicates the header/footer logic three times, and any future change to that shared logic (a new header format, say) has to be copy-pasted into every generator.',
  solution:
    'Write the fixed skeleton once, as a template method (ReportGenerator.generate()), that calls buildHeader(), then a single overridable "hook" step - formatData() - then buildFooter(). Each concrete subclass overrides only formatData(); the header/footer logic, and the order everything runs in, is written exactly once, in the base class.',
  analogy:
    'A recipe for "any stir-fry": heat oil, cook the specific ingredients your version calls for, then plate and garnish. The overall sequence is identical whether it\u2019s a chicken stir-fry or a tofu stir-fry - only the "cook the specific ingredients" step actually changes between them.',
  whenToUse: [
    'Several classes implement algorithms that are identical in structure but differ in one or a few specific steps.',
    'You want to enforce a fixed sequence of operations while still allowing subclasses to customize particular parts of it.',
    'You\u2019re seeing duplicated boilerplate across multiple classes, with only a small "custom" part actually varying between them.',
  ],
  pros: [
    'Eliminates duplicated boilerplate - the invariant parts of the algorithm live in exactly one place.',
    'Enforces a consistent overall structure across every variant, since subclasses can\u2019t reorder or skip the fixed steps.',
    'Adding a new variant only requires overriding the one varying step.',
  ],
  cons: [
    'Relies on inheritance, which more tightly couples subclasses to the base class\u2019s internal structure than composition-based alternatives (like Strategy).',
    'Can be restrictive if a new variant genuinely needs to change more than just the "hook" step the base class exposes.',
  ],
  structure: {
    nodes: [
      { id: 'base', label: 'ReportGenerator', role: 'interface', sub: '+generate() {template}\n+formatData() {hook}' },
      { id: 'csv', label: 'CSVReportGenerator', role: 'concrete' },
      { id: 'json', label: 'JSONReportGenerator', role: 'concrete' },
    ],
    edges: [
      { from: 'csv', to: 'base', label: 'extends', dashed: true },
      { from: 'json', to: 'base', label: 'extends', dashed: true },
    ],
  },
  structureNote:
    'generate() is defined once on ReportGenerator and never overridden - it is the "template." formatData() is defined as a stub on the base class purely so each subclass is forced to override it; buildHeader()/buildFooter() are inherited unchanged by everyone.',
  demoTitle: 'One report skeleton, three output formats',
  demoDescription:
    'Switch formats and notice the header/footer lines never change - only the body produced by the overridden formatData() step does.',
  sourceFileName: 'pattern.js',
};
