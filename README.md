# Design Patterns — JavaScript & React

All **23 Gang-of-Four design patterns** ([refactoring.guru](https://refactoring.guru/design-patterns)), each implemented in depth with:

- **Vanilla JS implementation** — framework-agnostic, heavily commented, no dependencies
- **Interactive React demo** — a live, click-through visualization of the pattern actually running
- **Structure diagram** — an auto-laid-out SVG box-and-arrow diagram of the pattern's participants
- **Full write-up** — problem, solution, real-world analogy, when to use it, pros/cons
- **Raw source viewer** — syntax-highlighted view of the exact `pattern.js` file

Built with React (JS, not TS) + Vite + `react-router-dom` (HashRouter, so it works from a static file server with no backend routing config).

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

Each pattern lives in its own self-contained folder:

```
src/patterns/<category>/<pattern-slug>/
  pattern.js   # vanilla JS implementation
  Demo.jsx     # interactive React demo
  meta.js      # title, tagline, problem/solution/analogy, pros/cons, structure diagram data
  index.js     # re-exports meta + Demo + raw source text (via Vite's `?raw` import)
```

`src/patterns/registry.js` imports every pattern's `meta` and assembles the sorted list the rest of the app (sidebar nav, home grid, pattern pages) reads from — nothing else hardcodes the list of 23.

## Pattern index

### Creational — object creation mechanisms

| # | Pattern | Summary |
|---|---------|---------|
| 1 | [Singleton](src/patterns/creational/singleton) | Guarantee a class has exactly one instance and provide one well-known, global point of access to it. |
| 2 | [Factory Method](src/patterns/creational/factory-method) | Define an interface for creating an object, but let subclasses decide which concrete class to instantiate. |
| 3 | [Abstract Factory](src/patterns/creational/abstract-factory) | Produce families of related objects without specifying their concrete classes, so the family always stays consistent. |
| 4 | [Builder](src/patterns/creational/builder) | Construct complex objects step by step, so the same construction process can produce different representations. |
| 5 | [Prototype](src/patterns/creational/prototype) | Copy existing objects without making your code depend on their concrete classes. |

### Structural — composing classes and objects into larger structures

| # | Pattern | Summary |
|---|---------|---------|
| 6 | [Adapter](src/patterns/structural/adapter) | Convert the interface of a class into another interface clients expect, letting incompatible pieces work together. |
| 7 | [Bridge](src/patterns/structural/bridge) | Split a class hierarchy into two independent hierarchies — abstraction and implementation — that can each grow without touching the other. |
| 8 | [Composite](src/patterns/structural/composite) | Compose objects into tree structures and let clients treat individual objects and compositions of objects uniformly. |
| 9 | [Decorator](src/patterns/structural/decorator) | Attach new behavior to an object dynamically by wrapping it, without altering its class or affecting other instances. |
| 10 | [Facade](src/patterns/structural/facade) | Provide a simple, unified interface to a complex subsystem of classes. |
| 11 | [Flyweight](src/patterns/structural/flyweight) | Share the common parts of many similar objects instead of storing them redundantly in every instance. |
| 12 | [Proxy](src/patterns/structural/proxy) | Provide a stand-in for another object that controls access to it — deferring cost, adding caching, or enforcing permissions. |

### Behavioral — algorithms and responsibilities between objects

| # | Pattern | Summary |
|---|---------|---------|
| 13 | [Chain of Responsibility](src/patterns/behavioral/chain-of-responsibility) | Pass a request along a chain of handlers until one of them handles it, without the sender needing to know which one will. |
| 14 | [Command](src/patterns/behavioral/command) | Turn a request into a stand-alone object, so it can be queued, logged, and — crucially — undone. |
| 15 | [Iterator](src/patterns/behavioral/iterator) | Provide a way to access the elements of a collection sequentially without exposing its underlying representation. |
| 16 | [Mediator](src/patterns/behavioral/mediator) | Reduce chaotic many-to-many dependencies between objects by forcing them to communicate through one mediator instead of directly. |
| 17 | [Memento](src/patterns/behavioral/memento) | Capture and externalize an object's internal state so it can be restored later, without violating its encapsulation. |
| 18 | [Observer](src/patterns/behavioral/observer) | Define a one-to-many dependency so that when one object changes state, every dependent is notified automatically. |
| 19 | [State](src/patterns/behavioral/state) | Let an object alter its behavior when its internal state changes, so it appears to change its class. |
| 20 | [Strategy](src/patterns/behavioral/strategy) | Define a family of interchangeable algorithms, encapsulate each one, and let the algorithm vary independently of the code that uses it. |
| 21 | [Template Method](src/patterns/behavioral/template-method) | Define the skeleton of an algorithm in a base class, and let subclasses override specific steps without changing the overall structure. |
| 22 | [Visitor](src/patterns/behavioral/visitor) | Separate an algorithm from the objects it operates on, so new operations can be added without modifying those objects' classes. |
| 23 | [Interpreter](src/patterns/behavioral/interpreter) | Define a grammar for a simple language, and build a tree of expression objects that can interpret sentences in it. |

## Tech stack

- React 18 + Vite 5
- `react-router-dom` (HashRouter)
- `lucide-react` for icons
- No CSS framework — a custom "blueprint / schematic sheet" design system (see `src/index.css`)
- Zero dependency for syntax highlighting or diagramming — both are hand-rolled (`CodeBlock.jsx`, `StructureDiagram.jsx`)
