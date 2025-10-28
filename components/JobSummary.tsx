
import React from 'react';
import { MpcJob, JobStatus } from '../types';
import { Card } from './Card';
import { JobPipeline } from './JobPipeline';
import { CheckCircleIcon, ArrowPathIcon, XCircleIcon, ExclamationCircleIcon, ClockIcon } from './icons';

interface JobSummaryProps {
  job: MpcJob;
  children?: React.ReactNode;
}

const getStatusIndicator = (status: JobStatus) => {
  switch (status) {
    case JobStatus.COMPLETED:
      return <div className="flex items-center space-x-2"><CheckCircleIcon className="text-green-400 w-5 h-5" /><span className="text-green-400 font-semibold">{status}</span></div>;
    case JobStatus.RUNNING:
      return <div className="flex items-center space-x-2"><ArrowPathIcon className="text-blue-400 w-5 h-5 animate-spin" /><span className="text-blue-400 font-semibold">{status}</span></div>;
    case JobStatus.FAILED:
      return <div className="flex items-center space-x-2"><XCircleIcon className="text-red-400 w-5 h-5" /><span className="text-red-400 font-semibold">{status}</span></div>;
    case JobStatus.ABORTED:
      return <div className="flex items-center space-x-2"><ExclamationCircleIcon className="text-yellow-400 w-5 h-5" /><span className="text-yellow-400 font-semibold">{status}</span></div>;
    case JobStatus.QUEUED:
      return <div className="flex items-center space-x-2"><ClockIcon className="text-gray-400 w-5 h-5" /><span className="text-gray-400 font-semibold">{status}</span></div>;
    default:
      return <span>{status}</span>;
  }
}

export const JobSummary: React.FC<JobSummaryProps> = ({ job, children }) => {
  return (
    <Card title={job.name} className="flex flex-col space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <p className="text-brand-text-dim">Job ID</p>
          <p className="font-mono text-xs">{job.id}</p>
        </div>
        <div>
          <p className="text-brand-text-dim">Type</p>
          <p>{job.type}</p>
        </div>
        <div>
          <p className="text-brand-text-dim">Status</p>
          {getStatusIndicator(job.status)}
        </div>
        <div>
          <p className="text-brand-text-dim">RNG Mode</p>
          <p className={job.rngMode === 'QRNG Hook' ? 'text-brand-accent' : ''}>{job.rngMode}</p>
        </div>
        <div>
          <p className="text-brand-text-dim">Parties</p>
          <p>{job.parties.join(', ')}</p>
        </div>
        <div>
          <p className="text-brand-text-dim">Submitted</p>
          <p>{new Date(job.submittedAt).toLocaleString()}</p>
        </div>
        {job.duration && (
          <div>
            <p className="text-brand-text-dim">Duration</p>
            <p>{job.duration}</p>
          </div>
        )}
      </div>
      
      <div>
        <p className="text-brand-text-dim text-sm mb-2">Pipeline</p>
        <JobPipeline pipeline={job.pipeline} jobId={job.id} />
      </div>

      {children}
    </Card>
  );
};
