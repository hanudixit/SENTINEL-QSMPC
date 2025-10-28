
import React from 'react';
import { Card } from './Card';
import { NIST_800_171_CONTROLS } from '../constants';
import { ComplianceControl } from '../types';

const StatusBadge: React.FC<{ status: ComplianceControl['status'] }> = ({ status }) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    const statusClasses = {
        Implemented: "bg-green-500/20 text-green-400",
        Partial: "bg-yellow-500/20 text-yellow-400",
        Planned: "bg-blue-500/20 text-blue-400",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
}

export const ComplianceView: React.FC = () => {
  return (
    <Card title="Compliance Posture: NIST 800-171" id="compliance-view">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-brand-text-dim">
          <thead className="text-xs text-brand-text uppercase bg-brand-dark/50">
            <tr>
              <th scope="col" className="px-6 py-3">Control ID</th>
              <th scope="col" className="px-6 py-3">Name</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Platform Feature Mapping</th>
            </tr>
          </thead>
          <tbody>
            {NIST_800_171_CONTROLS.map((control) => (
              <tr key={control.id} className="border-b border-brand-border hover:bg-brand-surface/50">
                <td className="px-6 py-4 font-mono">{control.id}</td>
                <td className="px-6 py-4">{control.name}</td>
                <td className="px-6 py-4"><StatusBadge status={control.status} /></td>
                <td className="px-6 py-4">{control.featureMapping}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
