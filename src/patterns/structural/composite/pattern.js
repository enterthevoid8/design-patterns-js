/**
 * COMPOSITE
 * ---------
 * Real-world use case: a file-system explorer. A Folder can contain Files
 * and other Folders, arbitrarily nested, and calling code often wants to
 * treat "a file" and "a folder full of files" the same way - e.g. "what's
 * the total size of this thing?" shouldn't need to know whether "this
 * thing" is a leaf or a whole subtree.
 *
 * Composite gives File (the leaf) and Folder (the composite) the exact
 * same interface (getSize(), getName()), so client code can recurse over
 * a whole tree without ever checking "is this a file or a folder?".
 */

class FileSystemNode {
  constructor(name) {
    this.name = name;
  }
  getName() {
    return this.name;
  }
  getSize() {
    throw new Error('getSize() must be implemented');
  }
}

/** Leaf: has no children, simply reports its own size. */
class FileNode extends FileSystemNode {
  constructor(name, sizeKb) {
    super(name);
    this.sizeKb = sizeKb;
  }
  getSize() {
    return this.sizeKb;
  }
}

/** Composite: delegates getSize() to its children and sums the results. */
class FolderNode extends FileSystemNode {
  constructor(name) {
    super(name);
    this.children = [];
  }
  add(node) {
    this.children.push(node);
    return this;
  }
  remove(node) {
    this.children = this.children.filter((c) => c !== node);
  }
  getSize() {
    // Recursion doesn't care whether each child is a FileNode or another
    // FolderNode - both expose getSize().
    return this.children.reduce((sum, child) => sum + child.getSize(), 0);
  }
}

export { FileSystemNode, FileNode, FolderNode };
