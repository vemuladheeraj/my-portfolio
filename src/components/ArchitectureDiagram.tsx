import React from 'react';
import { Layers, ArrowDown, Cpu, FileCode2, BarChart3, ShieldCheck } from 'lucide-react';

export const ArchitectureDiagram: React.FC = () => {
  const tiers = [
    {
      level: 'LEVEL 01',
      title: 'TEST SPECIFICATION LAYER',
      subtitle: 'High-Level Test Scenarios & Assertion Logic',
      icon: FileCode2,
      components: [
        'NUnit Test Fixtures',
        'No-Code Keyword DSL Scenarios',
        'Data-Driven Providers (JSON/Excel/SQL)',
      ],
      description: 'Declarative business scenarios decoupled from implementation details.',
    },
    {
      level: 'LEVEL 02',
      title: 'AUTOMATION FRAMEWORK CORE',
      subtitle: 'Driver Orchestration & Lifecycle Handlers',
      icon: Cpu,
      components: [
        'Driver Factory (Selenium WebDriver)',
        'Dynamic Synchronization & Explicit Wait Engine',
        'Configuration & Environment Injector (.NET)',
      ],
      description: 'Thread-safe management for parallel cross-browser execution.',
    },
    {
      level: 'LEVEL 03',
      title: 'REUSABLE COMPONENT LIBRARIES',
      subtitle: 'Shared Domain Abstractions',
      icon: Layers,
      components: [
        'Page Object Model (POM) Wrappers',
        'RESTful API Client (C# HttpClient / Postman)',
        'Database Validation Engine (SQL Server)',
      ],
      description: 'High-reusability modules cutting authoring overhead by ~50%.',
    },
    {
      level: 'LEVEL 04',
      title: 'EXECUTION & RUNTIME ENGINE',
      subtitle: 'Parallel Test Runners & Synchronization Guards',
      icon: ShieldCheck,
      components: [
        'NUnit Parallel Execution Harness',
        'Custom Retry & Stale-Element Interceptors',
        'Failure Screenshot & Video Artifact Capture',
      ],
      description: 'Concurrent suite execution maximizing CI agent throughput.',
    },
    {
      level: 'LEVEL 05',
      title: 'REPORTING & ENTERPRISE INTEGRATION',
      subtitle: 'Continuous Quality Dashboards & Issue Sync',
      icon: BarChart3,
      components: [
        'Azure DevOps & Jenkins CI/CD Pipeline Gates',
        'Automated Defect Dispatch to Jira / Rally',
        'Quality Telemetry & Executive Test Trend Metrics',
      ],
      description: 'Direct feedback loops gating builds and alerting stakeholders.',
    },
  ];

  return (
    <div className="border border-border-subtle bg-[#1A1D23] rounded-sm p-4 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-accent" />
          <span className="text-xs font-mono uppercase tracking-wider text-text-secondary font-semibold">
            Enterprise Architecture Stack (.NET / C#)
          </span>
        </div>
        <span className="text-[11px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
          Decoupled Multi-Tier System
        </span>
      </div>

      <div className="space-y-3">
        {tiers.map((tier, idx) => {
          const Icon = tier.icon;
          return (
            <React.Fragment key={tier.level}>
              <div className="bg-[#20242D] border border-border-subtle hover:border-accent/40 rounded-sm p-4 transition-all duration-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded bg-[#17191D] border border-border-subtle text-accent">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-accent font-semibold tracking-wider">
                        {tier.level}
                      </span>
                      <h4 className="text-xs font-bold text-text-primary tracking-wide">
                        {tier.title}
                      </h4>
                    </div>
                  </div>
                  <span className="text-[11px] text-text-muted font-mono">
                    {tier.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
                  {tier.components.map((comp) => (
                    <div
                      key={comp}
                      className="bg-[#17191D]/80 border border-border-subtle/80 px-2.5 py-1.5 rounded-sm text-[11px] font-mono text-text-secondary flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                      <span className="truncate">{comp}</span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-text-muted mt-2">
                  {tier.description}
                </p>
              </div>

              {idx < tiers.length - 1 && (
                <div className="flex justify-center -my-1">
                  <div className="w-6 h-6 rounded-full bg-[#17191D] border border-border-subtle flex items-center justify-center text-text-muted">
                    <ArrowDown className="w-3 h-3 text-accent/70" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
