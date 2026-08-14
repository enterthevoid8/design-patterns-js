/**
 * CHAIN OF RESPONSIBILITY
 * ------------------------
 * Real-world use case: a support ticket escalation path. Level 1 support
 * handles easy tickets, Level 2 handles harder ones, and a Manager handles
 * whatever's left - and none of them should need to know who comes after
 * them, only "am I able to resolve this, and if not, who's next?"
 *
 * Each handler either resolves the request or forwards it to the next
 * handler in the chain, without the original caller needing to know how
 * many handlers exist or in what order.
 */

class SupportHandler {
  setNext(handler) {
    this.next = handler;
    return handler; // returning `handler` lets calls be chained: a.setNext(b).setNext(c)
  }

  handle(ticket, trace = []) {
    if (this.next) {
      return this.next.handle(ticket, trace);
    }
    trace.push(`No handler in the chain could resolve "${ticket.subject}".`);
    return { resolvedBy: null, trace };
  }
}

class Level1Support extends SupportHandler {
  handle(ticket, trace = []) {
    trace.push(`Level1Support checking severity ${ticket.severity}...`);
    if (ticket.severity <= 1) {
      trace.push(`Level1Support resolved "${ticket.subject}".`);
      return { resolvedBy: 'Level1Support', trace };
    }
    trace.push('Level1Support cannot resolve this - escalating.');
    return super.handle(ticket, trace);
  }
}

class Level2Support extends SupportHandler {
  handle(ticket, trace = []) {
    trace.push(`Level2Support checking severity ${ticket.severity}...`);
    if (ticket.severity <= 3) {
      trace.push(`Level2Support resolved "${ticket.subject}".`);
      return { resolvedBy: 'Level2Support', trace };
    }
    trace.push('Level2Support cannot resolve this - escalating.');
    return super.handle(ticket, trace);
  }
}

class ManagerSupport extends SupportHandler {
  handle(ticket, trace = []) {
    trace.push(`ManagerSupport checking severity ${ticket.severity}...`);
    if (ticket.severity <= 5) {
      trace.push(`ManagerSupport resolved "${ticket.subject}".`);
      return { resolvedBy: 'ManagerSupport', trace };
    }
    trace.push('ManagerSupport cannot resolve this either.');
    return super.handle(ticket, trace);
  }
}

/** Wires up the default escalation chain: Level1 -> Level2 -> Manager. */
function buildSupportChain() {
  const level1 = new Level1Support();
  const level2 = new Level2Support();
  const manager = new ManagerSupport();
  level1.setNext(level2).setNext(manager);
  return level1;
}

export { SupportHandler, Level1Support, Level2Support, ManagerSupport, buildSupportChain };
