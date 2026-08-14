/**
 * MEDIATOR
 * --------
 * Real-world use case: a chat room. Without a mediator, every User object
 * would need direct references to every other User to send them a message
 * - an N-to-N web of dependencies that gets worse with every new
 * participant. Instead, each User only knows about one thing: the
 * ChatRoomMediator.
 */

class ChatRoomMediator {
  constructor() {
    this.users = [];
  }
  register(user) {
    this.users.push(user);
    user.mediator = this;
  }
  /** Broadcasts a message from `sender` to every other registered user. */
  send(message, sender) {
    return this.users
      .filter((u) => u !== sender)
      .map((u) => u.receive(message, sender));
  }
}

class User {
  constructor(name) {
    this.name = name;
    this.mediator = null;
    this.inbox = [];
  }
  send(message) {
    // User never talks to other Users directly - only to the mediator.
    return this.mediator.send(message, this);
  }
  receive(message, sender) {
    const entry = `${sender.name} \u2192 ${this.name}: ${message}`;
    this.inbox.push(entry);
    return entry;
  }
}

export { ChatRoomMediator, User };
