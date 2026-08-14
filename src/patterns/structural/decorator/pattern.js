/**
 * DECORATOR
 * ---------
 * Real-world use case: a coffee shop order. A base Coffee can be wrapped
 * with any combination of add-ons - Milk, Sugar, Whip - each of which
 * changes the price and description. Modeling every combination as its own
 * subclass (MilkSugarCoffee, MilkWhipCoffee, MilkSugarWhipCoffee...) would
 * need a new class for every possible combination.
 *
 * Instead, each add-on is a Decorator that *wraps* another Beverage
 * (the base coffee, or another decorator) and adds its own cost/description
 * on top - decorators can be stacked in any order, any number of times.
 */

class Beverage {
  cost() {
    throw new Error('cost() must be implemented');
  }
  describe() {
    throw new Error('describe() must be implemented');
  }
}

class Coffee extends Beverage {
  cost() {
    return 2.5;
  }
  describe() {
    return 'Coffee';
  }
}

/** Base decorator: wraps a Beverage and, by default, just forwards to it. */
class BeverageDecorator extends Beverage {
  constructor(beverage) {
    super();
    this.beverage = beverage;
  }
  cost() {
    return this.beverage.cost();
  }
  describe() {
    return this.beverage.describe();
  }
}

class WithMilk extends BeverageDecorator {
  cost() {
    return this.beverage.cost() + 0.5;
  }
  describe() {
    return `${this.beverage.describe()} + milk`;
  }
}

class WithSugar extends BeverageDecorator {
  cost() {
    return this.beverage.cost() + 0.2;
  }
  describe() {
    return `${this.beverage.describe()} + sugar`;
  }
}

class WithWhip extends BeverageDecorator {
  cost() {
    return this.beverage.cost() + 0.7;
  }
  describe() {
    return `${this.beverage.describe()} + whip`;
  }
}

const DECORATORS = { milk: WithMilk, sugar: WithSugar, whip: WithWhip };

/** Build a decorated beverage from a base plus a list of add-on keys. */
function buildOrder(addOns = []) {
  return addOns.reduce((beverage, key) => new DECORATORS[key](beverage), new Coffee());
}

export { Beverage, Coffee, BeverageDecorator, WithMilk, WithSugar, WithWhip, buildOrder };
