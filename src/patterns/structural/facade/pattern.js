/**
 * FACADE
 * ------
 * Real-world use case: placing an e-commerce order actually touches four
 * separate subsystems - checking Inventory, charging Payment, booking
 * Shipping, and sending a Notification - each with its own small interface
 * and its own ordering requirements (you must reserve stock before you
 * charge a card; you must charge before you book a courier, etc).
 *
 * Rather than making every "place order" call site learn and replay that
 * whole sequence, OrderFacade exposes one method - placeOrder() - that
 * knows the correct order of subsystem calls, so the rest of the app only
 * ever needs to know about the facade.
 */

class InventoryService {
  reserve(sku, qty) {
    return `Inventory: reserved ${qty}x ${sku}`;
  }
}

class PaymentService {
  charge(amount, currency) {
    return `Payment: charged ${amount.toFixed(2)} ${currency}`;
  }
}

class ShippingService {
  bookCourier(sku, qty) {
    return `Shipping: courier booked for ${qty}x ${sku}`;
  }
}

class NotificationService {
  sendReceipt(email) {
    return `Notification: receipt emailed to ${email}`;
  }
}

/** The Facade: one simple entry point over four subsystems. */
class OrderFacade {
  constructor() {
    this.inventory = new InventoryService();
    this.payment = new PaymentService();
    this.shipping = new ShippingService();
    this.notifications = new NotificationService();
  }

  placeOrder({ sku, qty, amount, currency, email }) {
    const steps = [];
    steps.push(this.inventory.reserve(sku, qty));
    steps.push(this.payment.charge(amount, currency));
    steps.push(this.shipping.bookCourier(sku, qty));
    steps.push(this.notifications.sendReceipt(email));
    return steps;
  }
}

export { InventoryService, PaymentService, ShippingService, NotificationService, OrderFacade };
