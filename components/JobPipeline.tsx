
import React from 'react';
import { PipelineStage } from '../types';
import { CheckCircleIcon, ClockIcon, ArrowPathIcon, XCircleIcon, ChevronRightIcon } from './icons';

interface JobPipelineProps {
  pipeline: PipelineStage[];
  jobId: string;
}

const StageStatusIcon = ({ status }: { status: PipelineStage['status'] }) => {
  switch (status) {
    case 'completed':
      return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
    case 'running':
      return <ArrowPathIcon className="w-5 h-5 text-blue-400 animate-spin" />;
    case 'pending':
      return <ClockIcon className="w-5 h-5 text-brand-text-dim" />;
    case 'failed':
      return <XCircleIcon className="w-5 h-5 text-red-400" />;
    default:
      return null;
  }
};

export const JobPipeline: React.FC<JobPipelineProps> = ({ pipeline, jobId }) => {
  return (
    <div id={`job-pipeline-${jobId}`} className="flex items-center space-x-2 md:space-x-4 overflow-x-auto p-2">
      {pipeline.map((stage, index) => (
        <React.Fragment key={stage.name}>
          <div className="flex flex-col items-center flex-shrink-0 text-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              stage.status === 'completed' ? 'bg-green-500/20' : 
              stage.status === 'running' ? 'bg-blue-500/20' : 
              'bg-brand-border'
            }`}>
              <StageStatusIcon status={stage.status} />
            </div>
            <p className="text-xs mt-2 text-brand-text-dim max-w-[80px]">{stage.name}</p>
            {stage.duration && <p className="text-xs text-brand-secondary">{stage.duration}</p>}
          </div>
          {index < pipeline.length - 1 && (
            <ChevronRightIcon className="w-5 h-5 text-brand-border flex-shrink-0" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
