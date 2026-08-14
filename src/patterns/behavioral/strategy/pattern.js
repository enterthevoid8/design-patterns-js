/**
 * STRATEGY
 * --------
 * Real-world use case: a trip planner that can compute a route as
 * "Fastest" (highway-biased), "Shortest" (most direct), or "Scenic"
 * (longer, prettier). The math for each is genuinely different - but the
 * planner itself shouldn't need an if/else per route type, and switching
 * strategies at runtime (the user toggling a preference) shouldn't require
 * building a whole new planner.
 */

class RouteStrategy {
  calculate(distanceKm) {
    throw new Error('calculate() must be implemented');
  }
}

class FastestRoute extends RouteStrategy {
  calculate(distanceKm) {
    const avgSpeedKmh = 95;
    return { label: 'Fastest (highway)', distanceKm, etaMin: Math.round((distanceKm / avgSpeedKmh) * 60) };
  }
}

class ShortestRoute extends RouteStrategy {
  calculate(distanceKm) {
    const adjusted = +(distanceKm * 0.85).toFixed(1); // more direct, less distance
    const avgSpeedKmh = 55; // but slower, local roads
    return { label: 'Shortest (direct)', distanceKm: adjusted, etaMin: Math.round((adjusted / avgSpeedKmh) * 60) };
  }
}

class ScenicRoute extends RouteStrategy {
  calculate(distanceKm) {
    const adjusted = +(distanceKm * 1.4).toFixed(1); // deliberately longer
    const avgSpeedKmh = 50;
    return { label: 'Scenic (coastal)', distanceKm: adjusted, etaMin: Math.round((adjusted / avgSpeedKmh) * 60) };
  }
}

/** The context: holds a strategy and delegates the actual computation to it. */
class TripPlanner {
  constructor(strategy) {
    this.strategy = strategy;
  }
  setStrategy(strategy) {
    this.strategy = strategy; // swap the algorithm at runtime
  }
  plan(distanceKm) {
    return this.strategy.calculate(distanceKm);
  }
}

export { RouteStrategy, FastestRoute, ShortestRoute, ScenicRoute, TripPlanner };
