/**
 * ADAPTER
 * -------
 * Real-world use case: two payment gateway SDKs with incompatible APIs.
 * A legacy Stripe-style client expects `charge(amountInCents, currency)`.
 * A PayPal-style client expects `makePayment({ total, currency })`. Our
 * checkout code shouldn't have to branch on "which gateway is this" every
 * time it wants to take a payment - it should call one method, on one
 * interface, always.
 *
 * Each Adapter translates our app's target interface (PaymentProcessor)
 * into whatever call shape the wrapped third-party client actually needs.
 */

// ---- Pre-existing, incompatible third-party clients (can't be edited) -----
class StripeClient {
  charge(amountInCents, currency) {
    return `Stripe: charged ${amountInCents} cents (${currency})`;
  }
}

class PayPalClient {
  makePayment({ total, currency }) {
    return `PayPal: payment of ${total} ${currency} completed`;
  }
}

// ---- Target interface our application actually wants to program against --
class PaymentProcessor {
  pay(amountInDollars, currency) {
    throw new Error('pay() must be implemented');
  }
}

// ---- Adapters --------------------------------------------------------------
class StripeAdapter extends PaymentProcessor {
  constructor(stripeClient = new StripeClient()) {
    super();
    this.client = stripeClient;
  }
  pay(amountInDollars, currency) {
    const cents = Math.round(amountInDollars * 100);
    return this.client.charge(cents, currency);
  }
}

class PayPalAdapter extends PaymentProcessor {
  constructor(paypalClient = new PayPalClient()) {
    super();
    this.client = paypalClient;
  }
  pay(amountInDollars, currency) {
    return this.client.makePayment({ total: amountInDollars.toFixed(2), currency });
  }
}

function getPaymentProcessor(gateway) {
  return gateway === 'paypal' ? new PayPalAdapter() : new StripeAdapter();
}

export { StripeClient, PayPalClient, PaymentProcessor, StripeAdapter, PayPalAdapter, getPaymentProcessor };
