export interface Role {
  company: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  award?: string;
  note?: string;
}

export const EXPERIENCE: Role[] = [
  {
    company: 'Optum',
    title: 'Advisory Services Consultant',
    period: 'Jul 2021 – Present',
    summary:
      'Lead automation architecture and build internal tools and AI-assisted workflows for enterprise healthcare applications.',
    highlights: [
      'Design C#, Selenium and NUnit frameworks across UI, API, integration and database layers',
      'Built low-code tooling that lets 20+ manual testers run automation',
      'Built a browser diagnostics tool that turns test sessions into structured Jira defects',
      'Prototyping AI agents that generate automation code from test requirements',
      '~40–50% productivity gain in selected workflows; zero critical defect leakage on key modules',
    ],
    award: '5× Diamond Bravo',
  },
  {
    company: 'Wells Fargo',
    title: 'Software Engineer, Senior Analyst',
    period: 'Sep 2019 – Jul 2021',
    summary: 'Built reusable automation for financial applications and automated Change Request workflows.',
    highlights: [
      'Automated Change Request workflows with UiPath — turnaround cut from 2 days to ~2 hours',
      'Generic automation framework adopted across multiple business lines',
      'Database validation and UAT support for financial systems',
    ],
  },
  {
    company: 'Accenture',
    title: 'Application Development Analyst',
    period: 'Aug 2014 – Aug 2019',
    summary: 'Test automation and regression engineering for the Schlumberger project.',
    highlights: [
      'Built and maintained the QTrac automated regression suite',
      'Sprint testing and third-party integration validation',
      'Automation that reduced testing cycle time',
    ],
    award: 'Productivity Award',
    note: 'Aug 2014 – Aug 2017 via Nexwave',
  },
];
