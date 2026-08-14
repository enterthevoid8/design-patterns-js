// Central registry: every pattern module exports { meta } from its index.js
// (meta = documentation + structure diagram data + Demo component + raw
// source), and this file just collects and sorts them. Sidebar, Home, and
// PatternPage all read from this one array/lookup - nothing else in the app
// hardcodes the list of 23 patterns.

import { meta as singleton } from './creational/singleton/index.js';
import { meta as factoryMethod } from './creational/factory-method/index.js';
import { meta as abstractFactory } from './creational/abstract-factory/index.js';
import { meta as builder } from './creational/builder/index.js';
import { meta as prototype } from './creational/prototype/index.js';

import { meta as adapter } from './structural/adapter/index.js';
import { meta as bridge } from './structural/bridge/index.js';
import { meta as composite } from './structural/composite/index.js';
import { meta as decorator } from './structural/decorator/index.js';
import { meta as facade } from './structural/facade/index.js';
import { meta as flyweight } from './structural/flyweight/index.js';
import { meta as proxy } from './structural/proxy/index.js';

import { meta as chainOfResponsibility } from './behavioral/chain-of-responsibility/index.js';
import { meta as command } from './behavioral/command/index.js';
import { meta as iterator } from './behavioral/iterator/index.js';
import { meta as mediator } from './behavioral/mediator/index.js';
import { meta as memento } from './behavioral/memento/index.js';
import { meta as observer } from './behavioral/observer/index.js';
import { meta as state } from './behavioral/state/index.js';
import { meta as strategy } from './behavioral/strategy/index.js';
import { meta as templateMethod } from './behavioral/template-method/index.js';
import { meta as visitor } from './behavioral/visitor/index.js';
import { meta as interpreter } from './behavioral/interpreter/index.js';

export const registry = [
  singleton,
  factoryMethod,
  abstractFactory,
  builder,
  prototype,
  adapter,
  bridge,
  composite,
  decorator,
  facade,
  flyweight,
  proxy,
  chainOfResponsibility,
  command,
  iterator,
  mediator,
  memento,
  observer,
  state,
  strategy,
  templateMethod,
  visitor,
  interpreter,
].sort((a, b) => a.number - b.number);

export const CATEGORY_ORDER = ['creational', 'structural', 'behavioral'];

export const CATEGORY_META = {
  creational: {
    label: 'Creational · 01–05',
    title: 'Creational patterns',
    description: 'Abstract the process of object creation, so code doesn\u2019t depend on the concrete classes it needs to instantiate.',
  },
  structural: {
    label: 'Structural · 06–12',
    title: 'Structural patterns',
    description: 'Compose classes and objects into larger, flexible structures while keeping them loosely coupled.',
  },
  behavioral: {
    label: 'Behavioral · 13–23',
    title: 'Behavioral patterns',
    description: 'Manage algorithms, responsibilities, and communication patterns between objects.',
  },
};
