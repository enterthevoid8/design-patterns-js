/**
 * STATE
 * -----
 * Real-world use case: an order's status - Pending, Paid, Shipped,
 * Delivered, Cancelled - where which actions are even legal (pay, ship,
 * cancel) depends entirely on the current status. Modeling this with a
 * pile of `if (this.status === 'paid' && action === 'ship')` checks
 * scattered through the Order class gets unmanageable fast as statuses
 * and transitions grow.
 *
 * Instead, each status is its own State class implementing the same
 * interface. Order just forwards every action to whatever state object
 * it currently holds - that state object alone decides whether the
 * action is legal and what the next state should be.
 */

class OrderState {
  constructor(order) {
    this.order = order;
  }
  pay() { this._reject('pay'); }
  ship() { this._reject('ship'); }
  deliver() { this._reject('deliver'); }
  cancel() { this._reject('cancel'); }
  _reject(action) {
    throw new Error(`Cannot ${action}() while order is ${this.name()}`);
  }
  name() {
    return this.constructor.name.replace('State', '');
  }
}

class PendingState extends OrderState {
  pay() { this.order._setState(new PaidState(this.order)); }
  cancel() { this.order._setState(new CancelledState(this.order)); }
}

class PaidState extends OrderState {
  ship() { this.order._setState(new ShippedState(this.order)); }
  cancel() { this.order._setState(new CancelledState(this.order)); }
}

class ShippedState extends OrderState {
  deliver() { this.order._setState(new DeliveredState(this.order)); }
}

class DeliveredState extends OrderState {}
class CancelledState extends OrderState {}

class Order {
  constructor() {
    this.state = new PendingState(this);
  }
  _setState(state) {
    this.state = state;
  }
  pay() { this.state.pay(); }
  ship() { this.state.ship(); }
  deliver() { this.state.deliver(); }
  cancel() { this.state.cancel(); }
  getStatus() {
    return this.state.name();
  }
}

export { OrderState, PendingState, PaidState, ShippedState, DeliveredState, CancelledState, Order };
