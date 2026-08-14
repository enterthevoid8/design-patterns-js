/**
 * OBSERVER
 * --------
 * Real-world use case: a stock ticker feeding a live price to several
 * independent UI widgets (a "latest price" readout, a price-history log,
 * a high/low alert banner). The ticker shouldn't need to know these
 * widgets exist as concrete classes - it should just be able to say
 * "price changed" and let whoever's listening react.
 */

class Subject {
  constructor() {
    this.observers = [];
  }
  subscribe(observer) {
    this.observers.push(observer);
    return () => this.unsubscribe(observer); // convenience unsubscribe handle
  }
  unsubscribe(observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }
  notify(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

class StockTicker extends Subject {
  constructor(symbol, price) {
    super();
    this.symbol = symbol;
    this.price = price;
  }
  setPrice(price) {
    this.price = price;
    this.notify({ symbol: this.symbol, price });
  }
}

export { Subject, StockTicker };
