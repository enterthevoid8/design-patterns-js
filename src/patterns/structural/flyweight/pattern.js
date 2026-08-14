/**
 * FLYWEIGHT
 * ---------
 * Real-world use case: rendering a forest of thousands of trees in a game
 * or map view. Every tree needs a species name, a color, and a mesh/texture
 * - but that data is identical for every tree of the same species. If each
 * tree instance stored its own full copy of species/color/texture, memory
 * use would scale with the *number of trees on screen* instead of the
 * *number of distinct species* - wildly wasteful once you're placing tens
 * of thousands of them.
 *
 * Flyweight splits each tree's data into:
 *   - intrinsic state (species, color, texture) - shared, reused, cached
 *     in a TreeType flyweight object.
 *   - extrinsic state (x, y position) - unique per placement, kept outside
 *     the flyweight and passed in only when needed.
 */

class TreeType {
  constructor(name, color, texture) {
    this.name = name;
    this.color = color;
    this.texture = texture;
  }
  /** Extrinsic state (x, y) is supplied by the caller, not stored here. */
  describeAt(x, y) {
    return `${this.name} (${this.color}, texture:${this.texture}) @ (${x}, ${y})`;
  }
}

/** Factory + cache: ensures identical (name, color, texture) triples share one object. */
class TreeTypeFactory {
  static #cache = new Map();

  static get(name, color, texture) {
    const key = `${name}|${color}|${texture}`;
    if (!TreeTypeFactory.#cache.has(key)) {
      TreeTypeFactory.#cache.set(key, new TreeType(name, color, texture));
    }
    return TreeTypeFactory.#cache.get(key);
  }

  static cacheSize() {
    return TreeTypeFactory.#cache.size;
  }

  static _resetForTests() {
    TreeTypeFactory.#cache.clear();
  }
}

/** The lightweight "context" object placed on the map - just position + a flyweight ref. */
class Tree {
  constructor(x, y, name, color, texture) {
    this.x = x;
    this.y = y;
    this.type = TreeTypeFactory.get(name, color, texture); // shared flyweight
  }
  describe() {
    return this.type.describeAt(this.x, this.y);
  }
}

class Forest {
  constructor() {
    this.trees = [];
  }
  plant(x, y, name, color, texture) {
    this.trees.push(new Tree(x, y, name, color, texture));
  }
  count() {
    return this.trees.length;
  }
  uniqueTypeCount() {
    return TreeTypeFactory.cacheSize();
  }
}

export { TreeType, TreeTypeFactory, Tree, Forest };
