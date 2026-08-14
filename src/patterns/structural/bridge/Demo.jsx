import React, { useMemo, useState } from 'react';
import { TV, Radio, RemoteControl, AdvancedRemoteControl } from './pattern.js';

export default function Demo() {
  const [deviceType, setDeviceType] = useState('tv');
  const [remoteType, setRemoteType] = useState('advanced');
  const [, forceRender] = useState(0);

  // The device instance and the remote instance are two independent
  // hierarchies, bridged only by the reference the remote holds.
  const device = useMemo(() => (deviceType === 'tv' ? new TV() : new Radio()), [deviceType]);
  const remote = useMemo(
    () => (remoteType === 'advanced' ? new AdvancedRemoteControl(device) : new RemoteControl(device)),
    [device, remoteType]
  );

  const rerender = () => forceRender((n) => n + 1);

  return (
    <div>
      <div className="two-col" style={{ marginBottom: 16 }}>
        <div className="field">
          <label>Device (implementor)</label>
          <select value={deviceType} onChange={(e) => setDeviceType(e.target.value)}>
            <option value="tv">TV</option>
            <option value="radio">Radio</option>
          </select>
        </div>
        <div className="field">
          <label>Remote (abstraction)</label>
          <select value={remoteType} onChange={(e) => setRemoteType(e.target.value)}>
            <option value="basic">RemoteControl (basic)</option>
            <option value="advanced">AdvancedRemoteControl</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}>
        <button className="btn primary" onClick={() => { remote.togglePower(); rerender(); }}>
          Toggle power
        </button>
        <button className="btn" onClick={() => { remote.volumeUp(); rerender(); }}>Volume +</button>
        <button className="btn" onClick={() => { remote.volumeDown(); rerender(); }}>Volume -</button>
        {remote.mute && (
          <button className="btn" onClick={() => { remote.mute(); rerender(); }}>Mute (advanced only)</button>
        )}
      </div>

      <div className="callout">
        <strong>{device.getName()}</strong> is currently{' '}
        <strong style={{ color: device.isOn() ? 'var(--green)' : 'var(--red)' }}>
          {device.isOn() ? 'ON' : 'OFF'}
        </strong>{' '}
        at volume <strong>{device.getVolume()}</strong>. Swap the device dropdown and the *same*
        remote logic keeps working unmodified.
      </div>
    </div>
  );
}
