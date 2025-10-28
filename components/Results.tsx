
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PsiResult, AggregateResult } from '../types';
import { Card } from './Card';

interface PsiResultsProps {
  jobId: string;
  result: PsiResult;
}

export const PsiResults: React.FC<PsiResultsProps> = ({ result, jobId }) => (
  <div id={`psi-results-${jobId}`} className="mt-4 p-4 bg-brand-dark/50 rounded-lg">
    <h3 className="font-semibold mb-2 text-brand-primary">PSI Results</h3>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
      <div className="bg-brand-surface p-4 rounded-lg">
        <p className="text-brand-text-dim text-sm">Intersection Size</p>
        <p className="text-3xl font-bold text-brand-accent">{result.intersectionSize.toLocaleString()}</p>
      </div>
      <div className="bg-brand-surface p-4 rounded-lg">
        <p className="text-brand-text-dim text-sm">Union Size</p>
        <p className="text-3xl font-bold">{result.unionSize.toLocaleString()}</p>
      </div>
       <div className="bg-brand-surface p-4 rounded-lg">
        <p className="text-brand-text-dim text-sm">Total Records Processed</p>
        <p className="text-3xl font-bold">{result.perPartyBlinds.reduce((a,b) => a+b, 0).toLocaleString()}</p>
      </div>
    </div>
  </div>
);

interface AggregationResultsProps {
  jobId: string;
  result: AggregateResult;
}

export const AggregationResults: React.FC<AggregationResultsProps> = ({ result, jobId }) => (
  <div id={`aggregation-results-${jobId}`} className="mt-4 p-4 bg-brand-dark/50 rounded-lg">
    <h3 className="font-semibold mb-2 text-brand-primary">{result.title}</h3>
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={result.items} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis type="number" stroke="#94a3b8" />
          <YAxis type="category" width={100} dataKey="name" stroke="#94a3b8" fontSize={12} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
            cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
          />
          <Bar dataKey="value" fill="#06b6d4" />
        </BarChart>
      </ResponsiveContainer>
    </div>
    <div className="text-xs text-brand-text-dim mt-2 text-center">
      Policy Guardrails Applied: k-Anonymity (k≥{result.policyGuardrails.kAnonymity}), Min. Result Set (≥{result.policyGuardrails.minResultSetSize}), Laplace Noise ({result.policyGuardrails.noiseAdded ? 'On' : 'Off'})
    </div>
  </div>
);
