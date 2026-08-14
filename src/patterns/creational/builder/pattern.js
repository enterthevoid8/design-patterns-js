/**
 * BUILDER
 * -------
 * Real-world use case: a pizza order. A Pizza has many optional,
 * independent knobs - size, crust, sauce, a variable list of toppings,
 * cheese level - and a constructor that tries to accept all of them
 * positionally (`new Pizza('L', 'thin', 'bbq', ['bacon','onion'], 'extra')`)
 * is unreadable and error-prone to call.
 *
 * Builder replaces that telescoping constructor with a fluent, step-by-step
 * API, and an optional Director that packages up common recipes so callers
 * don't have to remember every step for a "standard" pizza.
 */

class Pizza {
  constructor() {
    this.size = 'M';
    this.crust = 'classic';
    this.sauce = 'tomato';
    this.toppings = [];
    this.cheeseLevel = 'regular';
  }

  describe() {
    const toppings = this.toppings.length ? this.toppings.join(', ') : 'no toppings';
    return `${this.size} ${this.crust} crust, ${this.sauce} sauce, ${toppings}, ${this.cheeseLevel} cheese`;
  }
}

const SIZE_PRICE = { S: 6, M: 8.5, L: 11 };
const CRUST_PRICE = { classic: 0, thin: 0.5, 'deep-pan': 1, stuffed: 2 };
const CHEESE_PRICE = { light: 0, regular: 0, extra: 1.5 };
const TOPPING_PRICE = 1.25;

function computePrice(pizza) {
  return (
    SIZE_PRICE[pizza.size] +
    CRUST_PRICE[pizza.crust] +
    CHEESE_PRICE[pizza.cheeseLevel] +
    pizza.toppings.length * TOPPING_PRICE
  );
}

class PizzaBuilder {
  constructor() {
    this.pizza = new Pizza();
  }
  setSize(size) {
    this.pizza.size = size;
    return this; // returning `this` is what makes the calls chainable
  }
  setCrust(crust) {
    this.pizza.crust = crust;
    return this;
  }
  setSauce(sauce) {
    this.pizza.sauce = sauce;
    return this;
  }
  addTopping(topping) {
    if (!this.pizza.toppings.includes(topping)) this.pizza.toppings.push(topping);
    return this;
  }
  removeTopping(topping) {
    this.pizza.toppings = this.pizza.toppings.filter((t) => t !== topping);
    return this;
  }
  setCheeseLevel(level) {
    this.pizza.cheeseLevel = level;
    return this;
  }
  build() {
    return this.pizza;
  }
}

/** Director: knows the *recipes*, delegates the actual assembly to a builder. */
class PizzaDirector {
  static margherita(builder = new PizzaBuilder()) {
    return builder
      .setSize('M')
      .setCrust('thin')
      .setSauce('tomato')
      .addTopping('mozzarella')
      .addTopping('basil')
      .build();
  }

  static meatFeast(builder = new PizzaBuilder()) {
    return builder
      .setSize('L')
      .setCrust('deep-pan')
      .setSauce('bbq')
      .addTopping('pepperoni')
      .addTopping('bacon')
      .addTopping('sausage')
      .setCheeseLevel('extra')
      .build();
  }
}

export { Pizza, PizzaBuilder, PizzaDirector, computePrice };
