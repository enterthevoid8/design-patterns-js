/**
 * VISITOR
 * -------
 * Real-world use case: a shopping cart holding different item types
 * (Book, Electronics, Grocery), each needing several unrelated operations
 * performed on it - computing tax-adjusted price, computing shipping
 * weight, formatting a receipt line - and new operations keep getting
 * requested (a discount calculator, an export-to-CSV formatter...).
 *
 * Adding each new operation as a method on Book/Electronics/Grocery would
 * mean editing all three classes every time. Visitor moves each operation
 * into its own Visitor class instead, and uses "double dispatch" - each
 * item's accept(visitor) calls back the visitor's type-specific method -
 * so adding an operation means adding one new Visitor class, not touching
 * the item classes at all.
 */

class CartItem {
  accept(visitor) {
    throw new Error('accept() must be implemented');
  }
}

class Book extends CartItem {
  constructor(title, price) {
    super();
    this.title = title;
    this.price = price;
  }
  accept(visitor) {
    return visitor.visitBook(this); // double dispatch: item picks the right visitor method
  }
}

class Electronics extends CartItem {
  constructor(name, price, weightKg) {
    super();
    this.name = name;
    this.price = price;
    this.weightKg = weightKg;
  }
  accept(visitor) {
    return visitor.visitElectronics(this);
  }
}

class Grocery extends CartItem {
  constructor(name, price) {
    super();
    this.name = name;
    this.price = price;
  }
  accept(visitor) {
    return visitor.visitGrocery(this);
  }
}

/** Operation 1: tax-adjusted price (books are tax-exempt in many regions). */
class PriceVisitor {
  visitBook(book) { return book.price; }
  visitElectronics(e) { return +(e.price * 1.18).toFixed(2); }
  visitGrocery(g) { return +(g.price * 1.05).toFixed(2); }
}

/** Operation 2: shipping weight - a concern totally unrelated to pricing. */
class ShippingWeightVisitor {
  visitBook() { return 0.3; }
  visitElectronics(e) { return e.weightKg; }
  visitGrocery() { return 0.5; }
}

/** Operation 3: a human-readable receipt line. */
class ReceiptLineVisitor {
  visitBook(b) { return `Book: ${b.title} - $${b.price.toFixed(2)}`; }
  visitElectronics(e) { return `Electronics: ${e.name} - $${e.price.toFixed(2)} (${e.weightKg}kg)`; }
  visitGrocery(g) { return `Grocery: ${g.name} - $${g.price.toFixed(2)}`; }
}

export { CartItem, Book, Electronics, Grocery, PriceVisitor, ShippingWeightVisitor, ReceiptLineVisitor };
