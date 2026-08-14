/**
 * FACTORY METHOD
 * --------------
 * Real-world use case: a notification system that can send a message by
 * Email, SMS, or Push - and needs to grow to new channels later (Slack,
 * WhatsApp...) without the code that triggers notifications ever branching
 * on "if type === 'email' ... else if type === 'sms' ...".
 *
 * The Creator (NotifierCreator) defines the *skeleton* of sending a
 * notification (notify()), but delegates the one varying step - deciding
 * which concrete Notification to build - to a "factory method"
 * (createNotification()) that each subclass overrides.
 */

// ---- Product hierarchy -----------------------------------------------
class Notification {
  send(message) {
    throw new Error('send() must be implemented by a concrete Notification');
  }
}

class EmailNotification extends Notification {
  constructor(address) {
    super();
    this.address = address;
  }
  send(message) {
    return `\u2709 Email to ${this.address}: "${message}"`;
  }
}

class SMSNotification extends Notification {
  constructor(phone) {
    super();
    this.phone = phone;
  }
  send(message) {
    return `\u260E SMS to ${this.phone}: "${message}"`;
  }
}

class PushNotification extends Notification {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
  }
  send(message) {
    return `\u25CF Push to device ${this.deviceId}: "${message}"`;
  }
}

// ---- Creator hierarchy --------------------------------------------------
class NotifierCreator {
  /** The factory method. Subclasses decide *what* gets created. */
  createNotification() {
    throw new Error('createNotification() must be implemented by a subclass');
  }

  /** The part that never changes: build a notification, then send it. */
  notify(message) {
    const notification = this.createNotification();
    return notification.send(message);
  }
}

class EmailNotifierCreator extends NotifierCreator {
  constructor(address) {
    super();
    this.address = address;
  }
  createNotification() {
    return new EmailNotification(this.address);
  }
}

class SMSNotifierCreator extends NotifierCreator {
  constructor(phone) {
    super();
    this.phone = phone;
  }
  createNotification() {
    return new SMSNotification(this.phone);
  }
}

class PushNotifierCreator extends NotifierCreator {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
  }
  createNotification() {
    return new PushNotification(this.deviceId);
  }
}

/** Convenience lookup so client code can pick a creator by channel name. */
function getNotifierCreator(channel, target) {
  switch (channel) {
    case 'email':
      return new EmailNotifierCreator(target);
    case 'sms':
      return new SMSNotifierCreator(target);
    case 'push':
      return new PushNotifierCreator(target);
    default:
      throw new Error(`Unknown channel: ${channel}`);
  }
}

export { NotifierCreator, EmailNotifierCreator, SMSNotifierCreator, PushNotifierCreator, getNotifierCreator };
