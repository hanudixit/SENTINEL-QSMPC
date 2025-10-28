
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from './Card';
import { EntropyMetrics } from '../types';
import { generateEntropyMetrics } from '../constants';

const formatBits = (value: number) => {
    if (value > 1000000) return `${(value / 1000000).toFixed(1)} Mb/s`;
    if (value > 1000) return `${(value / 1000).toFixed(1)} kb/s`;
    return `${value.toFixed(0)} b/s`;
}

export const EntropyPanel: React.FC = () => {
  const data = generateEntropyMetrics();

  return (
    <Card title="Entropy Source Monitoring" id="entropy-panel">
      <div className="h-64 w-full">
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="timestamp" tick={false} />
            <YAxis tickFormatter={formatBits} stroke="#94a3b8"/>
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              labelFormatter={(label) => new Date(label).toLocaleTimeString()}
              formatter={(value: number) => [formatBits(value), '']}
            />
            <Legend wrapperStyle={{ color: '#cbd5e1' }} />
            <Line type="monotone" dataKey="os.bitsPerSecond" name="OS CSPRNG" stroke="#06b6d4" dot={false} strokeWidth={2} />
            <Line type="monotone" dataKey="qrng.bitsPerSecond" name="QRNG Hook" stroke="#f59e0b" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
