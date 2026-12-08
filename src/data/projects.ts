export interface Project {
  id: string;
  tag: string;
  title: string;
  problem: string;
  solution: string;
  steps: string[];
  outcomes: string[];
  stack: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'ai-automation-agent',
    tag: 'AI · Prototype',
    title: 'AI-Powered Test Automation Agent',
    problem:
      'Turning a written test case into automation means reading requirements, inspecting the DOM, picking locators and writing boilerplate — slow, repetitive work.',
    solution:
      'An agent that reads a test requirement, navigates the application, discovers UI elements, scores stable locators and generates C# automation code for an engineer to review.',
    steps: ['Test requirement', 'AI interpretation', 'App navigation', 'UI discovery', 'Locator scoring', 'C# code generation'],
    outcomes: [
      'Cuts manual element inspection and scaffolding for supported workflows',
      'Moves test authoring from natural language to reviewable code',
    ],
    stack: ['LLM agents', 'Selenium', 'DOM analysis', 'C#'],
  },
  {
    id: 'defect-reporting',
    tag: 'Developer tooling',
    title: 'Intelligent Defect Reporting Tool',
    problem:
      'Defect reports often lack clear steps and evidence, so developers spend time reproducing issues and hunting for logs.',
    solution:
      'A browser extension that records user actions, console errors and network activity during testing, then files a structured Jira ticket with reproduction steps and diagnostics attached.',
    steps: ['Tester interacts', 'Actions recorded', 'Console + network captured', 'Report assembled', 'Jira ticket created'],
    outcomes: [
      'Developers get steps, stack traces and network logs on the first submission',
      'Fewer back-and-forth loops between QA and development',
    ],
    stack: ['Browser extension', 'JavaScript', 'Jira REST API'],
  },
  {
    id: 'automation-framework',
    tag: 'Architecture · Production',
    title: 'Enterprise Automation Framework',
    problem:
      'Large suites become hard to maintain when scripts duplicate locators, mix test intent with implementation and rely on fragile waits.',
    solution:
      'A layered C# framework separating test specs, driver lifecycle, reusable page/API/database components and parallel execution, wired into CI and Jira/Rally.',
    steps: ['Test specs (NUnit)', 'Framework core', 'Reusable components', 'Parallel execution', 'CI + reporting'],
    outcomes: [
      '~50% reduction in test-script development time',
      'Stable regression runs across enterprise releases',
    ],
    stack: ['C# / .NET', 'Selenium', 'NUnit', 'SQL Server', 'Azure DevOps'],
  },
  {
    id: 'low-code',
    tag: 'Internal platform',
    title: 'Low-Code Automation Enablement',
    problem: 'Automation adoption stalls when only a few engineers can write and run the scripts.',
    solution:
      'Reusable automation actions exposed through a simple interface, so manual testers can build and run automated checks without writing code.',
    steps: ['Reusable action blocks', 'Simple test builder', 'Self-service runner', 'Results to Jira'],
    outcomes: ['20+ manual testers running automation independently', 'Faster team-wide regression turnaround'],
    stack: ['Low-code', 'Selenium', 'Jira'],
  },
];

