
import React from 'react';
import { Card } from './Card';
import { MOCK_AUDIT_LOGS } from '../constants';

export const AuditTrail: React.FC = () => {
  return (
    <Card title="Immutable Audit Trail" id="audit-trail">
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {MOCK_AUDIT_LOGS.map((log) => (
          <div key={log.id} className="p-3 bg-brand-dark/50 rounded-lg text-sm">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-brand-primary">{log.event}</span>
              <span className="text-xs text-brand-text-dim">{new Date(log.timestamp).toLocaleString()}</span>
            </div>
            <p className="text-brand-text-dim mt-1">{log.details}</p>
            <div className="font-mono text-xs mt-2 text-brand-secondary overflow-hidden whitespace-nowrap text-ellipsis">
              <p>Hash: {log.hash}</p>
              <p>Prev: {log.previousHash}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
