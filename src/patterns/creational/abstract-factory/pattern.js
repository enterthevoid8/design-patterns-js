/**
 * ABSTRACT FACTORY
 * ----------------
 * Real-world use case: a design system that ships two visual families -
 * "Light" and "Dark" (could just as easily be "Material" vs "Fluent"). A
 * Button and a Checkbox from the Light family must never accidentally end
 * up styled half-Light, half-Dark on the same screen. Abstract Factory
 * guarantees that whichever factory you pick, every widget it hands you
 * belongs to the *same* family.
 *
 * Where Factory Method gives you one factory method for one product,
 * Abstract Factory gives you a whole factory *object* with one method per
 * product in the family (createButton, createCheckbox, ...).
 */

// ---- Abstract products (duck-typed: any object with these methods works) --
class Button {
  render() { throw new Error('render() must be implemented'); }
}
class Checkbox {
  render() { throw new Error('render() must be implemented'); }
}

// ---- Light family ---------------------------------------------------------
class LightButton extends Button {
  render() {
    return { label: 'Button', className: 'demo-btn demo-btn--light', theme: 'light' };
  }
}
class LightCheckbox extends Checkbox {
  render() {
    return { label: 'Enabled', className: 'demo-checkbox demo-checkbox--light', theme: 'light' };
  }
}

// ---- Dark family -----------------------------------------------------------
class DarkButton extends Button {
  render() {
    return { label: 'Button', className: 'demo-btn demo-btn--dark', theme: 'dark' };
  }
}
class DarkCheckbox extends Checkbox {
  render() {
    return { label: 'Enabled', className: 'demo-checkbox demo-checkbox--dark', theme: 'dark' };
  }
}

// ---- Abstract factory interface --------------------------------------------
class UIThemeFactory {
  createButton() { throw new Error('createButton() must be implemented'); }
  createCheckbox() { throw new Error('createCheckbox() must be implemented'); }
}

class LightThemeFactory extends UIThemeFactory {
  createButton() { return new LightButton(); }
  createCheckbox() { return new LightCheckbox(); }
}

class DarkThemeFactory extends UIThemeFactory {
  createButton() { return new DarkButton(); }
  createCheckbox() { return new DarkCheckbox(); }
}

function getThemeFactory(themeName) {
  return themeName === 'dark' ? new DarkThemeFactory() : new LightThemeFactory();
}

export { UIThemeFactory, LightThemeFactory, DarkThemeFactory, getThemeFactory };
