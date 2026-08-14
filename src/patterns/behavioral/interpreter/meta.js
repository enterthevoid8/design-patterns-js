export const meta = {
  number: 23,
  slug: 'interpreter',
  title: 'Interpreter',
  category: 'behavioral',
  tagline:
    'Define a grammar for a simple language, and build a tree of expression objects that can interpret sentences in it.',
  problem:
    'A product search box wants to accept flexible filter queries like "price>100 AND category=electronics", possibly with OR and more conditions. Hand-writing bespoke JavaScript conditionals for every possible query shape a user might type doesn\u2019t scale, and it conflates "parsing the query" with "evaluating it against a product" in one tangled mess.',
  solution:
    'Define a tiny grammar (comparisons joined by AND/OR), parse a query string into a tree of Expression objects - Comparison as the leaf, AndExpression/OrExpression as composites - and give every node the same interpret(item) method. Evaluating a query against a product is just calling interpret() on the root of that tree; each node only needs to know how to combine or evaluate its own immediate children.',
  analogy:
    'A basic calculator reads "3 + 4 * 2" not as one big undifferentiated string, but as a small tree of operations - multiply 4 and 2, then add 3 to that result. Interpreter does the same thing for a tiny filter language instead of arithmetic.',
  whenToUse: [
    'You have a simple, well-scoped grammar (a query language, a rules engine, a small expression language) that needs to be parsed and evaluated repeatedly.',
    'The grammar is simple enough that a tree of small Expression classes stays manageable - Interpreter scales poorly to genuinely complex grammars, where a real parser generator is a better fit.',
    'You want the parsing (building the tree) and the evaluation (walking the tree) cleanly separated from each other.',
  ],
  pros: [
    'Each grammar rule becomes its own small, testable class instead of a monolithic parsing/evaluation function.',
    'New grammar rules can often be added as new Expression subclasses.',
    'Reuses the Composite pattern\u2019s recursive structure, so evaluating deeply nested expressions is straightforward.',
  ],
  cons: [
    'Scales poorly to complex grammars - the number of classes grows quickly, and performance can suffer versus a dedicated parser.',
    'For anything beyond a small, purpose-built language, a proper parser generator or existing expression library is usually a better investment.',
  ],
  structure: {
    nodes: [
      { id: 'expr', label: 'Expression', role: 'interface', sub: '+interpret(item)' },
      { id: 'comparison', label: 'Comparison (terminal)', role: 'concrete' },
      { id: 'and', label: 'AndExpression (composite)', role: 'concrete', sub: '- left, right: Expression' },
    ],
    edges: [
      { from: 'comparison', to: 'expr', label: 'implements', dashed: true },
      { from: 'and', to: 'expr', label: 'implements', dashed: true },
      { from: 'and', to: 'expr', label: 'composes 2x' },
    ],
  },
  structureNote:
    'AndExpression holds two Expression children - which may themselves be Comparisons or further AndExpression/OrExpression nodes - and interpret()s by combining their results. This is Composite\u2019s recursive shape, specialized for evaluating a parsed grammar.',
  demoTitle: 'A tiny filter-query language, parsed and interpreted live',
  demoDescription:
    'Every keystroke re-parses the query into an Expression tree and re-interprets it against the sample product list - edit it (or break it) to see both the parsed AST and the live results.',
  sourceFileName: 'pattern.js',
};
