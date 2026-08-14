import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StockTicker } from './pattern.js';

export default function Demo() {
  const ticker = useMemo(() => new StockTicker('ANTH', 128.4), []);
  const [price, setPrice] = useState(ticker.price);
  const [history, setHistory] = useState([]);
  const [alert, setAlert] = useState(null);
  const [historySubscribed, setHistorySubscribed] = useState(true);
  const boundsRef = useRef({ high: ticker.price, low: ticker.price });
  const historyUnsubRef = useRef(null);

  useEffect(() => {
    // Observer 1: keeps the latest price in view.
    const unsubPrice = ticker.subscribe({ update: (data) => setPrice(data.price) });
    // Observer 2: watches for new highs/lows.
    const unsubBounds = ticker.subscribe({
      update: (data) => {
        if (data.price > boundsRef.current.high) {
          boundsRef.current.high = data.price;
          setAlert(`New high: $${data.price.toFixed(2)}`);
        } else if (data.price < boundsRef.current.low) {
          boundsRef.current.low = data.price;
          setAlert(`New low: $${data.price.toFixed(2)}`);
        }
      },
    });
    // Observer 3: price history log - subscribed/unsubscribed on demand below.
    historyUnsubRef.current = ticker.subscribe({
      update: (data) => setHistory((h) => [data.price, ...h].slice(0, 8)),
    });

    return () => {
      unsubPrice();
      unsubBounds();
      if (historyUnsubRef.current) historyUnsubRef.current();
    };
  }, [ticker]);

  const tick = () => {
    const next = +(ticker.price + (Math.random() - 0.5) * 6).toFixed(2);
    ticker.setPrice(Math.max(1, next));
  };

  const toggleHistorySub = () => {
    if (historySubscribed) {
      if (historyUnsubRef.current) historyUnsubRef.current();
      historyUnsubRef.current = null;
    } else {
      historyUnsubRef.current = ticker.subscribe({
        update: (data) => setHistory((h) => [data.price, ...h].slice(0, 8)),
      });
    }
    setHistorySubscribed((s) => !s);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        <button className="btn primary" onClick={tick}>ticker.setPrice(random tick) →</button>
        <button className="btn" onClick={toggleHistorySub}>
          {historySubscribed ? 'Unsubscribe history widget' : 'Re-subscribe history widget'}
        </button>
      </div>

      <div className="two-col">
        <div className="demo-surface">
          <p className="section-label">Widget A — latest price</p>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30 }}>${price.toFixed(2)}</div>
          {alert && <div className="callout" style={{ marginTop: 12 }}>{alert}</div>}
        </div>
        <div className="demo-surface">
          <p className="section-label">Widget B — price history {!historySubscribed && '(unsubscribed)'}</p>
          <div className="log-console" style={{ maxHeight: 140 }}>
            {history.length === 0 && <div className="line">No ticks yet.</div>}
            {history.map((p, i) => <div className="line" key={i}>${p.toFixed(2)}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
