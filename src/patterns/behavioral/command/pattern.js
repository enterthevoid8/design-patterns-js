/**
 * COMMAND
 * -------
 * Real-world use case: a text editor with undo/redo. Every user action
 * (insert this text, delete that range) needs to be replayable backward.
 * If the editor just mutated its string directly, "undo" would have
 * nothing to reverse - there'd be no record of what changed or how to
 * invert it.
 *
 * Each action is wrapped in a Command object with execute() and undo().
 * A CommandHistory just pushes/pops these objects onto stacks - it never
 * needs to know what an "insert" or a "delete" actually *is*.
 */

class Editor {
  constructor() {
    this.text = '';
  }
  insertAt(position, str) {
    this.text = this.text.slice(0, position) + str + this.text.slice(position);
  }
  deleteAt(position, length) {
    this.text = this.text.slice(0, position) + this.text.slice(position + length);
  }
}

class Command {
  execute() { throw new Error('execute() must be implemented'); }
  undo() { throw new Error('undo() must be implemented'); }
}

class InsertTextCommand extends Command {
  constructor(editor, text, position) {
    super();
    this.editor = editor;
    this.text = text;
    this.position = position;
  }
  execute() {
    this.editor.insertAt(this.position, this.text);
  }
  undo() {
    this.editor.deleteAt(this.position, this.text.length);
  }
}

/** Manages the undo/redo stacks. Only ever calls execute()/undo() - never
 *  knows what kind of command it's holding. */
class CommandHistory {
  constructor() {
    this.undoStack = [];
    this.redoStack = [];
  }
  execute(command) {
    command.execute();
    this.undoStack.push(command);
    this.redoStack = []; // a fresh action invalidates the redo stack
  }
  undo() {
    const command = this.undoStack.pop();
    if (!command) return false;
    command.undo();
    this.redoStack.push(command);
    return true;
  }
  redo() {
    const command = this.redoStack.pop();
    if (!command) return false;
    command.execute();
    this.undoStack.push(command);
    return true;
  }
}

export { Editor, Command, InsertTextCommand, CommandHistory };
