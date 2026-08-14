/**
 * PROTOTYPE
 * ---------
 * Real-world use case: a simple vector-graphics canvas. Duplicating a shape
 * a user has already configured (color, position, size) should not require
 * the calling code to know whether it's holding a Circle or a Rectangle,
 * nor to re-run whatever constructor logic built it in the first place -
 * it should just be able to say "give me a copy of exactly this."
 *
 * Every shape implements clone() by copying its own prototype and own
 * fields, so the *base* Shape class can provide one clone() implementation
 * that automatically works correctly for every subclass - a new Circle
 * clones into a Circle, a new Rectangle clones into a Rectangle, with zero
 * per-subclass boilerplate.
 */

let nextId = 1;

class Shape {
  constructor(x, y, fill) {
    this.id = nextId++;
    this.x = x;
    this.y = y;
    this.fill = fill;
  }

  /**
   * Object.create(Object.getPrototypeOf(this)) builds a new, empty object
   * that shares this instance's prototype chain (so it's a Circle if `this`
   * is a Circle), then Object.assign copies over the own enumerable fields.
   * Subclasses never need to override this.
   */
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this));
    Object.assign(copy, this);
    copy.id = nextId++;
    return copy;
  }
}

class Circle extends Shape {
  constructor(x, y, fill, radius) {
    super(x, y, fill);
    this.radius = radius;
  }
  describe() {
    return `Circle #${this.id} r=${this.radius} at (${this.x}, ${this.y})`;
  }
}

class Rectangle extends Shape {
  constructor(x, y, fill, width, height) {
    super(x, y, fill);
    this.width = width;
    this.height = height;
  }
  describe() {
    return `Rectangle #${this.id} ${this.width}x${this.height} at (${this.x}, ${this.y})`;
  }
}

/**
 * A small prototype *registry*: a common extension of the pattern where,
 * instead of constructing shapes from scratch, callers clone a pre-made
 * "template" instance - handy for a palette of starter presets.
 */
class ShapePrototypeRegistry {
  constructor() {
    this.templates = new Map();
  }
  register(key, prototypeShape) {
    this.templates.set(key, prototypeShape);
  }
  spawn(key, overrides = {}) {
    const template = this.templates.get(key);
    if (!template) throw new Error(`No prototype registered for "${key}"`);
    return Object.assign(template.clone(), overrides);
  }
}

export { Shape, Circle, Rectangle, ShapePrototypeRegistry };
