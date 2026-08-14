/**
 * SINGLETON
 * ---------
 * Real-world use case: an application-wide Logger. Every module in an app
 * (auth, payments, UI, ...) wants to write to the *same* log stream so that
 * entries stay in one chronological, inspectable place. If each module
 * created its own Logger, you'd end up with fragmented logs and no single
 * source of truth.
 *
 * The pattern guarantees:
 *   1. Only one Logger instance ever exists for the lifetime of the app.
 *   2. That instance is reachable from anywhere via Logger.getInstance().
 *   3. Even calling `new Logger()` directly returns the existing instance,
 *      by returning it from the constructor - a resilience trick against
 *      code that forgets to use getInstance().
 */
class Logger {
  static #instance = null;

  #logs = [];
  #createdAt = null;
  #id = null;

  constructor() {
    // If an instance already exists, hand it back instead of building a new
    // one. This is what makes the pattern hold even if a caller writes
    // `new Logger()` instead of `Logger.getInstance()`.
    if (Logger.#instance) {
      return Logger.#instance;
    }

    this.#createdAt = new Date().toISOString();
    this.#id = Math.random().toString(36).slice(2, 8);
    Logger.#instance = this;
  }

  /** Canonical access point. Lazily creates the instance on first call. */
  static getInstance() {
    if (!Logger.#instance) {
      Logger.#instance = new Logger();
    }
    return Logger.#instance;
  }

  log(source, message) {
    const entry = {
      id: this.#logs.length + 1,
      source,
      message,
      time: new Date().toLocaleTimeString(),
    };
    this.#logs.push(entry);
    return entry;
  }

  getLogs() {
    return [...this.#logs];
  }

  getCreatedAt() {
    return this.#createdAt;
  }

  getId() {
    return this.#id;
  }

  clear() {
    this.#logs = [];
  }

  /** Test-only escape hatch: never expose this outside of tests. */
  static _resetForTests() {
    Logger.#instance = null;
  }
}

export default Logger;
