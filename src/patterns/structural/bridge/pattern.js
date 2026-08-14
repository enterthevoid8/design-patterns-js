/**
 * BRIDGE
 * ------
 * Real-world use case: a universal remote control that must work with many
 * kinds of devices (TV, Radio, and later Soundbar, SmartLight...) and come
 * in multiple flavors (a Basic remote, an Advanced remote with mute/favorite
 * channel). Without Bridge you'd need a class for every combination -
 * BasicTVRemote, AdvancedTVRemote, BasicRadioRemote, AdvancedRadioRemote -
 * and that grid explodes as either axis grows.
 *
 * Bridge splits the two axes into two separate hierarchies that reference
 * each other: RemoteControl (the abstraction, "what the user presses") and
 * Device (the implementor, "what actually changes the hardware"). Either
 * side can grow independently.
 */

// ---- Implementor hierarchy: the devices being controlled ------------------
class Device {
  isOn() { throw new Error('isOn() must be implemented'); }
  turnOn() { throw new Error('turnOn() must be implemented'); }
  turnOff() { throw new Error('turnOff() must be implemented'); }
  getVolume() { throw new Error('getVolume() must be implemented'); }
  setVolume(v) { throw new Error('setVolume() must be implemented'); }
  getName() { throw new Error('getName() must be implemented'); }
}

class TV extends Device {
  #on = false;
  #volume = 20;
  getName() { return 'TV'; }
  isOn() { return this.#on; }
  turnOn() { this.#on = true; }
  turnOff() { this.#on = false; }
  getVolume() { return this.#volume; }
  setVolume(v) { this.#volume = Math.max(0, Math.min(100, v)); }
}

class Radio extends Device {
  #on = false;
  #volume = 35;
  getName() { return 'Radio'; }
  isOn() { return this.#on; }
  turnOn() { this.#on = true; }
  turnOff() { this.#on = false; }
  getVolume() { return this.#volume; }
  setVolume(v) { this.#volume = Math.max(0, Math.min(100, v)); }
}

// ---- Abstraction hierarchy: the remotes, each holding a Device reference --
class RemoteControl {
  constructor(device) {
    this.device = device; // the "bridge" - a reference, not inheritance
  }
  togglePower() {
    this.device.isOn() ? this.device.turnOff() : this.device.turnOn();
  }
  volumeUp() {
    this.device.setVolume(this.device.getVolume() + 10);
  }
  volumeDown() {
    this.device.setVolume(this.device.getVolume() - 10);
  }
}

/** Refined abstraction: adds behavior without touching Device at all. */
class AdvancedRemoteControl extends RemoteControl {
  mute() {
    this.device.setVolume(0);
  }
}

export { Device, TV, Radio, RemoteControl, AdvancedRemoteControl };
