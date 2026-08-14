import React, { useMemo, useState } from 'react';
import { FastestRoute, ShortestRoute, ScenicRoute, TripPlanner } from './pattern.js';

const STRATEGIES = {
  fastest: new FastestRoute(),
  shortest: new ShortestRoute(),
  scenic: new ScenicRoute(),
};

export default function Demo() {
  const [key, setKey] = useState('fastest');
  const [distance, setDistance] = useState(120);
  const planner = useMemo(() => new TripPlanner(STRATEGIES.fastest), []);

  planner.setStrategy(STRATEGIES[key]); // swap the algorithm on the same planner instance
  const plan = planner.plan(Number(distance));

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 8 }}>
        <div className="field">
          <label>Straight-line distance (km)</label>
          <input type="number" value={distance} onChange={(e) => setDistance(e.target.value)} />
        </div>
        <div className="field">
          <label>Strategy</label>
          <select value={key} onChange={(e) => setKey(e.target.value)}>
            <option value="fastest">FastestRoute</option>
            <option value="shortest">ShortestRoute</option>
            <option value="scenic">ScenicRoute</option>
          </select>
        </div>
      </div>

      <div className="callout">
        <strong>{plan.label}</strong> — {plan.distanceKm} km, ETA {plan.etaMin} min
      </div>

      <p className="prose" style={{ marginTop: 14 }}>
        <code>planner.plan(distance)</code> never changes - only{' '}
        <code>planner.setStrategy(...)</code> does, swapping in a completely different
        calculation at runtime on the very same TripPlanner instance.
      </p>
    </div>
  );
}
