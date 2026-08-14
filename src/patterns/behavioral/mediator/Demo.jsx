import React, { useMemo, useState } from 'react';
import { ChatRoomMediator, User } from './pattern.js';

export default function Demo() {
  const { room, alice, bob, carol } = useMemo(() => {
    const room = new ChatRoomMediator();
    const alice = new User('Alice');
    const bob = new User('Bob');
    const carol = new User('Carol');
    [alice, bob, carol].forEach((u) => room.register(u));
    return { room, alice, bob, carol };
  }, []);

  const users = { Alice: alice, Bob: bob, Carol: carol };
  const [sender, setSender] = useState('Alice');
  const [message, setMessage] = useState('Standup moved to 10am');
  const [, setTick] = useState(0);

  const send = () => {
    users[sender].send(message);
    setTick((t) => t + 1);
  };

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 8 }}>
        <div className="field">
          <label>Sender</label>
          <select value={sender} onChange={(e) => setSender(e.target.value)}>
            {Object.keys(users).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Message</label>
          <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>
      </div>
      <button className="btn primary" onClick={send}>sender.send(message) → mediator broadcasts</button>

      <div className="two-col" style={{ marginTop: 20 }}>
        {Object.values(users).map((u) => (
          <div key={u.name}>
            <p className="section-label">{u.name}'s inbox</p>
            <div className="log-console" style={{ minHeight: 90 }}>
              {u.inbox.length === 0 && <div className="line">Empty.</div>}
              {u.inbox.map((line, i) => <div className="line" key={i}>{line}</div>)}
            </div>
          </div>
        ))}
      </div>

      <p className="prose" style={{ marginTop: 16 }}>
        Alice's <code>send()</code> call never references Bob or Carol directly - it only calls
        <code>this.mediator.send()</code>, and the room decides who receives it.
      </p>
    </div>
  );
}
