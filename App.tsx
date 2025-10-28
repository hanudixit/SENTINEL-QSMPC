
import React, { useState } from 'react';
import { MOCK_JOBS } from './constants';
import { JobType, JobStatus, AggregateResult, PsiResult } from './types';
import { Card } from './components/Card';
import { JobSummary } from './components/JobSummary';
import { PsiResults, AggregationResults } from './components/Results';
import { EntropyPanel } from './components/EntropyPanel';
import { ComplianceView } from './components/ComplianceView';
import { AuditTrail } from './components/AuditTrail';
import { InvestorMode } from './components/InvestorMode';
import { DashboardIcon, JobsIcon, ComplianceIcon, AuditIcon, PlayIcon } from './components/icons';

type View = 'dashboard' | 'jobs' | 'compliance' | 'audit';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isInvestorMode, setInvestorMode] = useState(false);
  
  const psiJobs = MOCK_JOBS.filter(job => job.type === JobType.PSI);
  const aggJobs = MOCK_JOBS.filter(job => job.type === JobType.AGGREGATION);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'jobs':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>MPC Jobs</h1>
            <div>
              <h2 className="text-xl font-semibold mb-4 text-brand-primary">Private Set Intersection</h2>
              {psiJobs.map(job => (
                <JobSummary key={job.id} job={job}>
                  {job.status === JobStatus.COMPLETED && job.result && (
                    <PsiResults jobId={job.id} result={job.result as PsiResult} />
                  )}
                </JobSummary>
              ))}
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4 text-brand-primary">Secure Aggregation</h2>
              {aggJobs.map(job => (
                <JobSummary key={job.id} job={job}>
                  {job.status === JobStatus.COMPLETED && job.result && (
                    <AggregationResults jobId={job.id} result={job.result as AggregateResult} />
                  )}
                </JobSummary>
              ))}
            </div>
          </div>
        );
      case 'compliance':
        return <ComplianceView />;
      case 'audit':
        return <AuditTrail />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      <InvestorMode isActive={isInvestorMode} onClose={() => setInvestorMode(false)} />
      <aside className="w-16 md:w-56 bg-brand-surface p-2 md:p-4 flex flex-col space-y-4 border-r border-brand-border">
        <div>
          <h1 className="text-xl font-bold text-brand-primary hidden md:block" style={{ fontFamily: 'Orbitron, sans-serif' }}>Q-SMPC</h1>
          <p className="text-xs text-brand-secondary hidden md:block mt-1">by MKJHA Consulting, Inc.</p>
        </div>
        <nav className="flex-grow">
          <ul>
            <NavItem icon={<DashboardIcon className="w-6 h-6"/>} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
            <NavItem icon={<JobsIcon className="w-6 h-6"/>} label="Jobs" active={activeView === 'jobs'} onClick={() => setActiveView('jobs')} />
            <NavItem icon={<ComplianceIcon className="w-6 h-6"/>} label="Compliance" active={activeView === 'compliance'} onClick={() => setActiveView('compliance')} />
            <NavItem icon={<AuditIcon className="w-6 h-6"/>} label="Audit Trail" active={activeView === 'audit'} onClick={() => setActiveView('audit')} />
          </ul>
        </nav>
        <button onClick={() => setInvestorMode(true)} className="w-full flex items-center justify-center md:justify-start space-x-2 px-3 py-2 rounded-lg text-brand-accent bg-brand-accent/10 hover:bg-brand-accent/20 transition-colors">
          <PlayIcon className="w-6 h-6"/>
          <span className="hidden md:inline font-semibold">Investor Demo</span>
        </button>
      </aside>
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-brand-dark overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    active: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick}) => (
    <li>
        <a href="#" onClick={(e) => { e.preventDefault(); onClick(); }} 
            className={`flex items-center space-x-3 p-3 my-1 rounded-lg transition-colors ${
                active ? 'bg-brand-primary/10 text-brand-primary font-semibold' : 'text-brand-text-dim hover:bg-brand-border/50'
            }`}>
            {icon}
            <span className="hidden md:inline">{label}</span>
        </a>
    </li>
);

const DashboardView: React.FC = () => (
    <div className="space-y-6">
        <h1 id="dashboard-header" className="text-2xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>Dashboard</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <JobSummary job={MOCK_JOBS[0]}>
              <PsiResults jobId={MOCK_JOBS[0].id} result={MOCK_JOBS[0].result as PsiResult} />
          </JobSummary>
          <JobSummary job={MOCK_JOBS[1]}>
              <AggregationResults jobId={MOCK_JOBS[1].id} result={MOCK_JOBS[1].result as AggregateResult} />
          </JobSummary>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <EntropyPanel />
            </div>
            <div className="lg:col-span-1">
                <Card title="Active Jobs">
                    { MOCK_JOBS.filter(j => j.status === JobStatus.RUNNING).map(job => (
                        <div key={job.id} className="p-2 border-b border-brand-border">
                            <p className="font-semibold">{job.name}</p>
                            <p className="text-sm text-brand-text-dim">{job.type}</p>
                        </div>
                    )) }
                </Card>
            </div>
        </div>
         <div className="grid grid-cols-1">
             <ComplianceView />
         </div>
    </div>
);

export default App;
