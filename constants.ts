
import { MpcJob, JobType, JobStatus, RngMode, PsiResult, AggregateResult, EntropyMetrics, AuditLog, ComplianceControl, DemoStep } from './types';

export const MOCK_PSI_JOB: MpcJob = {
  id: 'psi-job-001',
  name: 'Cross-Agency Watchlist Intersection (Q3)',
  type: JobType.PSI,
  status: JobStatus.COMPLETED,
  parties: ['Agency A', 'Agency B', 'Prime Contractor'],
  rngMode: RngMode.OS,
  submittedAt: '2025-10-26T10:00:00Z',
  completedAt: '2025-10-26T10:12:34Z',
  duration: '12m 34s',
  pipeline: [
    { name: 'Data Ingestion', status: 'completed', duration: '1m 15s' },
    { name: 'Key Exchange', status: 'completed', duration: '0m 45s' },
    { name: 'Blinding & Shuffling', status: 'completed', duration: '6m 22s' },
    { name: 'Intersection Compute', status: 'completed', duration: '3m 58s' },
    { name: 'Result Finalization', status: 'completed', duration: '0m 14s' },
  ],
  result: {
    intersectionSize: 1042,
    unionSize: 748958,
    perPartyBlinds: [250000, 250000, 250000],
  } as PsiResult,
};

export const MOCK_AGG_JOB: MpcJob = {
  id: 'agg-job-001',
  name: 'Threat Intel IOC Aggregation (Weekly)',
  type: JobType.AGGREGATION,
  status: JobStatus.COMPLETED,
  parties: ['Intel Partner 1', 'Intel Partner 2', 'Internal SOC', 'Govt Feed'],
  rngMode: RngMode.QRNG,
  submittedAt: '2025-10-27T14:00:00Z',
  completedAt: '2025-10-27T14:02:15Z',
  duration: '2m 15s',
  pipeline: [
    { name: 'Schema Validation', status: 'completed', duration: '0m 5s' },
    { name: 'Secure Aggregation', status: 'completed', duration: '1m 55s' },
    { name: 'Policy Application', status: 'completed', duration: '0m 10s' },
    { name: 'Result Release', status: 'completed', duration: '0m 5s' },
  ],
  result: {
    title: 'Malware Families by Count',
    type: 'bar',
    dataKey: 'value',
    items: [
      { name: 'Zeus', value: 450 },
      { name: 'Cobalt Strike', value: 312 },
      { name: 'Emotet', value: 280 },
      { name: 'Qakbot', value: 198 },
      { name: 'IcedID', value: 150 },
      { name: 'Other (k-anonymized)', value: 45 },
    ],
    policyGuardrails: {
      kAnonymity: 5,
      minResultSetSize: 20,
      noiseAdded: true,
    },
  } as AggregateResult,
};

export const MOCK_RUNNING_JOB: MpcJob = {
  id: 'psi-job-002',
  name: 'Active Investigation Subject Sync',
  type: JobType.PSI,
  status: JobStatus.RUNNING,
  parties: ['Agency C', 'Agency D'],
  rngMode: RngMode.OS,
  submittedAt: '2025-10-27T15:00:00Z',
  pipeline: [
    { name: 'Data Ingestion', status: 'completed', duration: '0m 55s' },
    { name: 'Key Exchange', status: 'completed', duration: '0m 30s' },
    { name: 'Blinding & Shuffling', status: 'running' },
    { name: 'Intersection Compute', status: 'pending' },
    { name: 'Result Finalization', status: 'pending' },
  ],
};

export const MOCK_JOBS = [MOCK_PSI_JOB, MOCK_AGG_JOB, MOCK_RUNNING_JOB];

export const generateEntropyMetrics = (): EntropyMetrics[] => {
  const data: EntropyMetrics[] = [];
  const startTime = new Date().getTime() - 60 * 1000;
  for (let i = 0; i < 60; i++) {
    data.push({
      timestamp: startTime + i * 1000,
      os: {
        bitsPerSecond: 20000 + Math.random() * 5000,
        reseeds: i % 20 === 0 ? 1 : 0,
      },
      qrng: {
        bitsPerSecond: 150000 + Math.random() * 20000,
        reseeds: i % 15 === 0 ? 1 : 0,
      },
    });
  }
  return data;
};

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'log-1', jobId: 'psi-job-001', timestamp: '2025-10-26T10:12:34Z', event: 'Job Completed', details: 'Result signature verified.', hash: 'a1b2c3d4...', previousHash: 'e5f6g7h8...' },
  { id: 'log-2', jobId: 'psi-job-001', timestamp: '2025-10-26T10:12:20Z', event: 'Result Finalization', details: 'Aggregated final results.', hash: 'e5f6g7h8...', previousHash: 'i9j0k1l2...' },
  { id: 'log-3', jobId: 'psi-job-001', timestamp: '2025-10-26T10:00:00Z', event: 'Job Started', details: 'Parties: Agency A, Agency B, Prime Contractor', hash: 'i9j0k1l2...', previousHash: 'm3n4o5p6...' },
  { id: 'log-4', jobId: 'agg-job-001', timestamp: '2025-10-27T14:02:15Z', event: 'Job Completed', details: 'Policy guardrails applied.', hash: 'q7r8s9t0...', previousHash: 'u1v2w3x4...' },
];

export const NIST_800_171_CONTROLS: ComplianceControl[] = [
    { id: '3.1.1', name: 'Access Control', description: 'Limit information system access to authorized users.', status: 'Implemented', featureMapping: 'User authentication via OIDC, role-based access control (RBAC).' },
    { id: '3.3.1', name: 'Audit and Accountability', description: 'Create and retain information system audit records.', status: 'Implemented', featureMapping: 'Append-only, hash-chained audit log service for all MPC jobs.' },
    { id: '3.13.11', name: 'System and Communications Protection', description: 'Employ cryptographic mechanisms to prevent unauthorized disclosure of information during transmission.', status: 'Implemented', featureMapping: 'TLS 1.3 for all external traffic, mTLS for inter-service communication.' },
    { id: '3.13.16', name: 'System and Communications Protection', description: 'Protect the confidentiality of CUI at rest.', status: 'Partial', featureMapping: 'Data-at-rest encryption for job artifacts and metadata (S3/Postgres). Key management rotation in progress.' },
    { id: '3.5.3', name: 'Identification and Authentication', description: 'Use multi-factor authentication for local and network access.', status: 'Planned', featureMapping: 'Integration with OIDC providers that enforce MFA policies.' },
];


export const INVESTOR_DEMO_SCRIPT: DemoStep[] = [
    { target: '#dashboard-header', title: "Welcome to the Q-SMPC Platform", caption: "This is the central command dashboard for secure, multi-party computation, tailored for defense and cybersecurity missions." },
    { target: '#job-pipeline-psi-job-001', title: "Visualizing MPC Jobs", caption: "Here we see a completed Cross-Agency Watchlist job. Our platform provides full visibility into the cryptographic pipeline, showing timings for each stage." },
    { target: '#psi-results-psi-job-001', title: "Privacy-Preserving Results", caption: "The job found 1,042 watchlist overlaps without any agency revealing its full list. This is privacy-preserving intelligence at scale." },
    { target: '#entropy-panel', title: "Entropy-Enhanced Security", caption: "Our platform's security is enhanced by high-quality randomness. We monitor both the standard OS provider and can hook into a Quantum Random Number Generator (QRNG) for enhanced, unpredictable cryptography." },
    { target: '#aggregation-results-agg-job-001', title: "Secure Threat-Intel Aggregation", caption: "Multiple organizations contributed threat data. We securely aggregated malware family counts, applying policy guardrails like k-anonymity to protect sources." },
    { target: '#compliance-view', title: "Built-in Compliance", caption: "The platform is designed to meet strict government standards. We map features directly to controls like NIST 800-171, simplifying accreditation." },
    { target: '#audit-trail', title: "Immutable Audit Trail", caption: "Every action is recorded in a tamper-evident, hash-chained log, ensuring full accountability and forensic capability. This concludes our demonstration." },
];