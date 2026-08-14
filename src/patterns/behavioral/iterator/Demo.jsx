import React, { useMemo, useState } from 'react';
import { Playlist } from './pattern.js';

function buildPlaylist() {
  return new Playlist()
    .add('Clair de Lune')
    .add('Take Five')
    .add('So What')
    .add('Blue in Green')
    .add('Waltz for Debby');
}

export default function Demo() {
  const playlist = useMemo(buildPlaylist, []);
  const [mode, setMode] = useState('sequential');
  const [iterator, setIterator] = useState(null);
  const [played, setPlayed] = useState([]);

  const start = () => {
    // Both branches return an object that follows the exact same
    // { next(): {value, done} } iterator protocol.
    const it = mode === 'sequential' ? playlist[Symbol.iterator]() : playlist.shuffledIterator();
    setIterator(it);
    setPlayed([]);
  };

  const playNext = () => {
    if (!iterator) return;
    const { value, done } = iterator.next();
    if (!done) setPlayed((p) => [...p, value]);
  };

  const playAllWithForOf = () => {
    const order = mode === 'sequential' ? playlist : { [Symbol.iterator]: () => playlist.shuffledIterator() };
    const all = [];
    for (const song of order) all.push(song); // <- the iterator protocol at work
    setPlayed(all);
    setIterator(null);
  };

  return (
    <div>
      <div className="field" style={{ maxWidth: 220 }}>
        <label>Traversal</label>
        <select value={mode} onChange={(e) => { setMode(e.target.value); setIterator(null); setPlayed([]); }}>
          <option value="sequential">Sequential</option>
          <option value="shuffled">Shuffled</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: 10, margin: '14px 0 18px' }}>
        <button className="btn" onClick={start}>New iterator</button>
        <button className="btn" onClick={playNext} disabled={!iterator}>iterator.next() →</button>
        <button className="btn primary" onClick={playAllWithForOf}>for (const s of playlist) — play all</button>
      </div>

      <div className="log-console">
        {played.length === 0 && <div className="line">Nothing played yet.</div>}
        {played.map((song, i) => <div className="line" key={i}>{i + 1}. {song}</div>)}
      </div>
    </div>
  );
}
