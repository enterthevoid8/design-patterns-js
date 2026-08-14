import React, { useState } from 'react';
import { getNotifierCreator } from './pattern.js';

const CHANNELS = [
  { value: 'email', label: 'Email', placeholder: 'ada@lovelace.dev' },
  { value: 'sms', label: 'SMS', placeholder: '+91 98765 43210' },
  { value: 'push', label: 'Push', placeholder: 'device-A17F' },
];

export default function Demo() {
  const [channel, setChannel] = useState('email');
  const [target, setTarget] = useState('ada@lovelace.dev');
  const [message, setMessage] = useState('Your build passed CI ✅');
  const [sent, setSent] = useState([]);

  const current = CHANNELS.find((c) => c.value === channel);

  const send = () => {
    // The client only ever talks to NotifierCreator's `notify()` method -
    // it never touches EmailNotification/SMSNotification/PushNotification
    // directly, and never branches on `channel` itself.
    const creator = getNotifierCreator(channel, target);
    const result = creator.notify(message);
    setSent((s) => [{ id: s.length + 1, result, time: new Date().toLocaleTimeString() }, ...s]);
  };

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 8 }}>
        <div className="field">
          <label>Channel</label>
          <select value={channel} onChange={(e) => { setChannel(e.target.value); setTarget(CHANNELS.find(c=>c.value===e.target.value).placeholder); }}>
            {CHANNELS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Target ({current.label.toLowerCase()})</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label>Message</label>
        <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <button className="btn primary" onClick={send}>notify() →</button>

      <div className="log-console" style={{ marginTop: 16 }}>
        {sent.length === 0 && <div className="line">Nothing sent yet.</div>}
        {sent.map((s) => (
          <div className="line" key={s.id}><span className="t">{s.time}</span>{s.result}</div>
        ))}
      </div>
    </div>
  );
}
