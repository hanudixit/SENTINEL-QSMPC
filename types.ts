
export enum JobType {
  PSI = "Private Set Intersection",
  AGGREGATION = "Secure Aggregation",
}

export enum JobStatus {
  QUEUED = "Queued",
  RUNNING = "Running",
  COMPLETED = "Completed",
  FAILED = "Failed",
  ABORTED = "Aborted",
}

export enum RngMode {
  OS = "OS CSPRNG",
  QRNG = "QRNG Hook",
}

export interface MpcJob {
  id: string;
  name: string;
  type: JobType;
  status: JobStatus;
  parties: string[];
  rngMode: RngMode;
  submittedAt: string;
  completedAt?: string;
  duration?: string;
  pipeline: PipelineStage[];
  result?: PsiResult | AggregateResult;
}

export interface PipelineStage {
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  duration?: string;
}

export interface PsiResult {
  intersectionSize: number;
  unionSize: number;
  perPartyBlinds: number[];
}

export interface AggregateResult {
  title: string;
  type: 'bar' | 'line';
  dataKey: string;
  items: { name: string; value: number }[];
  policyGuardrails: {
    kAnonymity: number;
    minResultSetSize: number;
    noiseAdded: boolean;
  };
}

export interface EntropyMetrics {
  timestamp: number;
  os: {
    bitsPerSecond: number;
    reseeds: number;
  };
  qrng: {
    bitsPerSecond: number;
    reseeds: number;
  };
}

export interface AuditLog {
  id: string;
  timestamp: string;
  event: string;
  jobId: string;
  details: string;
  hash: string;
  previousHash: string;
}

export interface ComplianceControl {
  id: string;
  name: string;
  description: string;
  status: 'Implemented' | 'Partial' | 'Planned';
  featureMapping: string;
}

export interface DemoStep {
  target: string;
  title: string;
  caption: string;
  action?: 'click' | 'wait';
}
