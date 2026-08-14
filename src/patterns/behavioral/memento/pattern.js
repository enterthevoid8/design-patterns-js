/**
 * MEMENTO
 * -------
 * Real-world use case: a document editor with named "checkpoints" a user
 * can save and jump back to - distinct from linear undo/redo (Command):
 * here the user explicitly decides when to snapshot the whole document
 * state, and can restore any earlier checkpoint, not just step back one
 * action at a time.
 *
 * Document (the "originator") knows how to save its own state into an
 * opaque DocumentMemento and how to restore from one. History (the
 * "caretaker") just stores a list of mementos - it never reaches into a
 * memento's internals or knows what a "document" even contains.
 */

class DocumentMemento {
  constructor(content, label) {
    this._content = content; // conceptually private - only Document reads this back
    this.label = label;
    this.timestamp = new Date().toLocaleTimeString();
  }
  /** Intentionally the only accessor - keeps the snapshot near-opaque to callers. */
  getContent() {
    return this._content;
  }
}

class Document {
  constructor() {
    this.content = '';
  }
  type(text) {
    this.content += text;
  }
  save(label) {
    return new DocumentMemento(this.content, label);
  }
  restore(memento) {
    this.content = memento.getContent();
  }
}

/** Caretaker: manages mementos without inspecting or modifying their content. */
class History {
  constructor() {
    this.checkpoints = [];
  }
  push(memento) {
    this.checkpoints.push(memento);
  }
  at(index) {
    return this.checkpoints[index];
  }
}

export { Document, DocumentMemento, History };
