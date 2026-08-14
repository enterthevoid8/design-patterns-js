/**
 * PROXY
 * -----
 * Two classic proxy flavors, both demonstrated here:
 *
 * 1. VIRTUAL PROXY - a heavy "real image" object is expensive to create
 *    (imagine decoding a multi-megabyte photo), so ImageProxy defers that
 *    cost until the image is actually displayed, and caches the result so
 *    later requests are instant.
 *
 * 2. PROTECTION PROXY - a sensitive operation (deleting a user account)
 *    should only run if the caller has the right role. AdminActionProxy
 *    checks permissions *before* ever touching the real subject.
 *
 * Both share the same shape: the proxy implements the same interface as
 * the real object, and controls access to it instead of replacing it.
 */

// ---- 1. Virtual proxy: lazy, cached image loading --------------------------
class RealImage {
  constructor(url) {
    this.url = url;
    // Pretend decoding a full-resolution image is expensive.
    this.pixelData = `<decoded bytes for ${url}>`;
  }
  render() {
    return `Rendering ${this.url} (${this.pixelData})`;
  }
}

class ImageProxy {
  constructor(url) {
    this.url = url;
    this.realImage = null; // not created until first render()
  }
  render() {
    if (!this.realImage) {
      this.realImage = new RealImage(this.url); // expensive work, deferred
    }
    return this.realImage.render(); // subsequent calls reuse the cached instance
  }
  isLoaded() {
    return this.realImage !== null;
  }
}

// ---- 2. Protection proxy: gate a sensitive action behind a role check -----
class UserAccountService {
  deleteUser(userId) {
    return `User ${userId} permanently deleted.`;
  }
}

class ProtectedUserAccountService {
  constructor(realService, currentUserRole) {
    this.realService = realService;
    this.currentUserRole = currentUserRole;
  }
  deleteUser(userId) {
    if (this.currentUserRole !== 'admin') {
      throw new Error(`Access denied: role "${this.currentUserRole}" cannot delete users.`);
    }
    return this.realService.deleteUser(userId);
  }
}

export { RealImage, ImageProxy, UserAccountService, ProtectedUserAccountService };
