/**
 * ITERATOR
 * --------
 * Real-world use case: a music Playlist that needs to be walked in more
 * than one order - sequential (as added) and shuffled - without exposing
 * its internal array or forcing every caller to re-implement shuffling
 * logic themselves.
 *
 * Playlist implements the standard JS iterable protocol (Symbol.iterator)
 * for the default, sequential walk - which is what makes `for...of playlist`
 * and the spread operator work "for free" - plus a separate shuffledIterator()
 * for an alternate traversal, both returning objects that follow the same
 * { next(): { value, done } } iterator protocol.
 */

class SequentialIterator {
  constructor(songs) {
    this.songs = songs;
    this.index = 0;
  }
  next() {
    if (this.index < this.songs.length) {
      return { value: this.songs[this.index++], done: false };
    }
    return { value: undefined, done: true };
  }
  [Symbol.iterator]() {
    return this;
  }
}

class ShuffledIterator {
  constructor(songs) {
    // Fisher-Yates-ish shuffle of *indices*, so the underlying array is
    // never mutated - just the traversal order.
    this.order = [...songs.keys()];
    for (let i = this.order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.order[i], this.order[j]] = [this.order[j], this.order[i]];
    }
    this.songs = songs;
    this.pos = 0;
  }
  next() {
    if (this.pos < this.order.length) {
      return { value: this.songs[this.order[this.pos++]], done: false };
    }
    return { value: undefined, done: true };
  }
  [Symbol.iterator]() {
    return this;
  }
}

class Playlist {
  constructor() {
    this.songs = [];
  }
  add(song) {
    this.songs.push(song);
    return this;
  }

  /** Default iteration order: sequential. Enables `for (const s of playlist)`. */
  [Symbol.iterator]() {
    return new SequentialIterator(this.songs);
  }

  shuffledIterator() {
    return new ShuffledIterator(this.songs);
  }
}

export { Playlist, SequentialIterator, ShuffledIterator };
