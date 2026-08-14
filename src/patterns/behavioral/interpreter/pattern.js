/**
 * INTERPRETER
 * -----------
 * Real-world use case: a tiny product-filter query language, like
 * "price>100 AND category=electronics", typed into a search box. Rather
 * than hand-writing bespoke filter logic for every possible query shape,
 * we define a small grammar and build an Abstract Syntax Tree (AST) of
 * Expression objects that each know how to interpret() themselves against
 * a given product.
 *
 * This is essentially Composite specialized for grammars: AndExpression
 * and OrExpression are composites that combine two child expressions;
 * Comparison is the terminal/leaf expression that actually reads a field.
 */

class Expression {
  interpret(item) {
    throw new Error('interpret() must be implemented');
  }
}

/** Terminal expression: a single "field OP value" condition. */
class Comparison extends Expression {
  constructor(field, operator, value) {
    super();
    this.field = field;
    this.operator = operator;
    this.value = value;
  }
  interpret(item) {
    const actual = item[this.field];
    switch (this.operator) {
      case '>': return actual > this.value;
      case '<': return actual < this.value;
      case '>=': return actual >= this.value;
      case '<=': return actual <= this.value;
      case '=': return String(actual).toLowerCase() === String(this.value).toLowerCase();
      default: throw new Error(`Unknown operator "${this.operator}"`);
    }
  }
  toString() {
    return `${this.field} ${this.operator} ${this.value}`;
  }
}

/** Non-terminal expression: combines two sub-expressions with AND. */
class AndExpression extends Expression {
  constructor(left, right) {
    super();
    this.left = left;
    this.right = right;
  }
  interpret(item) {
    return this.left.interpret(item) && this.right.interpret(item);
  }
  toString() {
    return `(${this.left} AND ${this.right})`;
  }
}

/** Non-terminal expression: combines two sub-expressions with OR. */
class OrExpression extends Expression {
  constructor(left, right) {
    super();
    this.left = left;
    this.right = right;
  }
  interpret(item) {
    return this.left.interpret(item) || this.right.interpret(item);
  }
  toString() {
    return `(${this.left} OR ${this.right})`;
  }
}

function parseComparison(str) {
  const match = str.trim().match(/^(\w+)\s*(>=|<=|>|<|=)\s*(.+)$/);
  if (!match) throw new Error(`Cannot parse condition: "${str.trim()}"`);
  const [, field, operator, rawValue] = match;
  const value = Number.isNaN(Number(rawValue)) ? rawValue.trim() : Number(rawValue);
  return new Comparison(field, operator, value);
}

/** Recursive-descent-ish parser: builds an Expression tree from a query string. */
function parseQuery(query) {
  const orParts = query.split(/\s+OR\s+/i);
  const orExpr = orParts
    .map((part) => {
      const andParts = part.split(/\s+AND\s+/i);
      return andParts.map(parseComparison).reduce((acc, expr) => (acc ? new AndExpression(acc, expr) : expr), null);
    })
    .reduce((acc, expr) => (acc ? new OrExpression(acc, expr) : expr), null);
  return orExpr;
}

export { Expression, Comparison, AndExpression, OrExpression, parseQuery };
