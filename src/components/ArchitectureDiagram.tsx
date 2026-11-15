import React from 'react';
import { Layers, Cpu, FileCode2, BarChart3, ShieldCheck } from 'lucide-react';

export const ArchitectureDiagram: React.FC = () => {
  const tiers = [
    {
      level: 'LEVEL 01',
      title: 'TEST SPECIFICATION LAYER',
      subtitle: 'High-Level Test Scenarios & Assertion Logic',
      icon: FileCode2,
      components: [
        'NUnit Test Fixtures',
        'Data-Driven Providers (JSON / SQL)',
        'Declarative Test Assertions',
      ],
      description: 'Declarative business scenarios decoupled from DOM and network implementation.',
    },
    {
      level: 'LEVEL 02',
      title: 'AUTOMATION FRAMEWORK CORE',
      subtitle: 'Driver Orchestration & Lifecycle Handlers',
      icon: Cpu,
      components: [
        'Driver Factory (Selenium WebDriver / Playwright)',
        'Dynamic Synchronization & Explicit Polling',
        'Configuration & Environment Injector (.NET)',
      ],
      description: 'Thread-safe management for high-concurrency parallel browser execution.',
    },
    {
      level: 'LEVEL 03',
      title: 'REUSABLE COMPONENT LIBRARIES',
      subtitle: 'Shared Domain Abstractions',
      icon: Layers,
      components: [
        'Page Object Model (POM) Wrappers',
        'RESTful API Client (C# HttpClient)',
        'Database Validation Engine (SQL Server)',
      ],
      description: 'High-reusability modules reducing authoring overhead by approximately 50%.',
    },
    {
      level: 'LEVEL 04',
      title: 'EXECUTION & RUNTIME ENGINE',
      subtitle: 'Parallel Test Runners & Synchronization Guards',
      icon: ShieldCheck,
      components: [
        'NUnit Parallel Execution Harness',
        'Custom Retry & Stale-Element Interceptors',
        'Failure Evidence & Screenshot Capture',
      ],
      description: 'Concurrent suite execution maximizing CI agent throughput and reliability.',
    },
    {
      level: 'LEVEL 05',
      title: 'REPORTING & ENTERPRISE INTEGRATION',
      subtitle: 'Continuous Quality Dashboards & Issue Sync',
      icon: BarChart3,
      components: [
        'Azure DevOps & Jenkins CI/CD Pipeline Gates',
        'Automated Defect Dispatch to Jira / Rally',
        'Telemetry & Executive Quality Dashboards',
      ],
      description: 'Direct feedback loops gating builds and alerting engineering teams.',
    },
  ];

  return (
    <div className="border border-[#2A3335] bg-[#121619] rounded-xs p-4 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A3335] pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-accent" />
          <span className="text-xs font-mono uppercase tracking-wider text-[#A0AAA7] font-semibold">
            Enterprise Automation Architecture Stack (.NET / C#)
          </span>
        </div>
        <span className="text-[11px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-xs border border-accent/25">
          Decoupled Multi-Tier System
        </span>
      </div>

      <div className="space-y-3">
        {tiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <div
              key={tier.level}
              className="bg-[#1A2024] border border-[#2A3335] hover:border-accent/40 rounded-xs p-4 transition-all duration-200"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-xs bg-[#0B0D0F] border border-[#2A3335] text-accent">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-accent font-semibold tracking-wider">
                      {tier.level}
                    </span>
                    <h4 className="text-xs font-bold text-[#F2F4F1] tracking-wide font-display">
                      {tier.title}
                    </h4>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#727D7B] md:text-right">
                  {tier.subtitle}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {tier.components.map((comp) => (
                  <span
                    key={comp}
                    className="px-2 py-0.5 rounded-xs bg-[#0B0D0F] text-[10px] font-mono text-[#A0AAA7] border border-[#2A3335]"
                  >
                    {comp}
                  </span>
                ))}
              </div>

              <p className="text-xs text-[#A0AAA7] leading-relaxed">
                {tier.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
