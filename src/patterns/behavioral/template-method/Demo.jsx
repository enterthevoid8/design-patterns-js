import React, { useMemo, useState } from 'react';
import { CSVReportGenerator, JSONReportGenerator, HTMLReportGenerator } from './pattern.js';
import CodeBlock from '../../../components/CodeBlock.jsx';

const DATA = [
  { product: 'Widget A', unitsSold: 420, revenue: 8190 },
  { product: 'Widget B', unitsSold: 218, revenue: 5232 },
  { product: 'Widget C', unitsSold: 97, revenue: 3395 },
];

const GENERATORS = {
  csv: new CSVReportGenerator(),
  json: new JSONReportGenerator(),
  html: new HTMLReportGenerator(),
};

export default function Demo() {
  const [format, setFormat] = useState('csv');
  const report = useMemo(() => GENERATORS[format].generate(DATA), [format]);

  return (
    <div>
      <div className="field" style={{ maxWidth: 220, marginBottom: 16 }}>
        <label>Export format</label>
        <select value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="csv">CSV</option>
          <option value="json">JSON</option>
          <option value="html">HTML</option>
        </select>
      </div>

      <p className="section-label">generator.generate(data) output</p>
      <CodeBlock code={report} showLineNumbers={false} />

      <p className="prose" style={{ marginTop: 14 }}>
        The header line and footer line are identical across every format above - only the body
        between them changes, because only <code>formatData()</code> is overridden. The overall
        skeleton in <code>ReportGenerator.generate()</code> is written exactly once.
      </p>
    </div>
  );
}
