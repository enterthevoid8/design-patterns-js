export const meta = {
  number: 14,
  slug: 'command',
  title: 'Command',
  category: 'behavioral',
  tagline:
    'Turn a request into a stand-alone object, so it can be queued, logged, and - crucially - undone.',
  problem:
    'A text editor needs undo/redo. If typing directly mutates the editor\u2019s string, there is no record of *what* changed or *how to reverse it* once it\u2019s done - undo would have nothing to work from beyond a full state snapshot per keystroke.',
  solution:
    'Wrap every action (insert this text at this position) in a Command object that knows both how to execute() itself and how to undo() itself. A CommandHistory just pushes executed commands onto an undo stack and pops them off to reverse - it never needs to understand what "insert" or "delete" actually mean.',
  analogy:
    'A restaurant order slip: the waiter doesn\u2019t cook anything themselves, they write down a self-contained command ("Table 4: medium-rare steak") and hand it to the kitchen. The same slip can be queued, reprioritized, or - if the kitchen keeps a log - looked back on later.',
  whenToUse: [
    'You need undo/redo, and each user action needs to know how to reverse itself.',
    'You want to queue, log, or schedule operations for later execution rather than running them immediately.',
    'You want to decouple the object that invokes an action (a button) from the object that knows how to perform it.',
  ],
  pros: [
    'Undo/redo falls out naturally once every action is an object with execute()/undo().',
    'Decouples the invoker (UI button) from the receiver (the editor) - the invoker just calls execute().',
    'Commands can be queued, logged, serialized, or composed into macro-commands.',
  ],
  cons: [
    'Adds a class per distinct action, which can feel heavy for simple, one-off operations.',
    'Reliable undo requires every command to correctly capture enough information to reverse itself - easy to get subtly wrong.',
  ],
  structure: {
    nodes: [
      { id: 'invoker', label: 'CommandHistory (invoker)', role: 'concrete', sub: '+execute()\n+undo()/redo()' },
      { id: 'command', label: 'Command', role: 'interface', sub: '+execute()\n+undo()' },
      { id: 'concreteCmd', label: 'InsertTextCommand', role: 'concrete' },
      { id: 'receiver', label: 'Editor (receiver)', role: 'concrete' },
    ],
    edges: [
      { from: 'invoker', to: 'command', label: 'holds & calls' },
      { from: 'concreteCmd', to: 'command', label: 'implements', dashed: true },
      { from: 'concreteCmd', to: 'receiver', label: 'acts on' },
    ],
  },
  structureNote:
    'CommandHistory (the invoker) never touches Editor (the receiver) directly - it only ever calls execute()/undo() on whatever Command it\u2019s holding. InsertTextCommand is the only thing that knows Editor\u2019s actual API.',
  demoTitle: 'A text editor with command-based undo/redo',
  demoDescription:
    'Every "insert" button wraps the action in an InsertTextCommand pushed onto CommandHistory. Undo/redo just pop commands off stacks and call undo()/execute() - they never touch the editor\u2019s text directly.',
  sourceFileName: 'pattern.js',
};
