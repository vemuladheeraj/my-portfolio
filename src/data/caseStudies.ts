export interface WorkflowStep {
  step: number;
  title: string;
  subtext: string;
  description: string;
  technicalNote?: string;
}

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  description: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  category: string;
  title: string;
  headline: string;
  status: "Prototype" | "Internal Tool" | "Enterprise Architecture" | "Internal Platform";
  statusBadge: string;
  summary: string;
  problem: string;
  approach: string;
  pipeline?: WorkflowStep[];
  workflow?: WorkflowStep[];
  architectureLayers?: ArchitectureLayer[];
  engineeringThemes: string[];
  technologies: string[];
  outcomes: string[];
  confidentialityNote: string;
  isFlagship?: boolean;
}

export const SELECTED_PROJECTS: CaseStudy[] = [
  {
    id: "ai-automation-agent",
    number: "01",
    category: "AI Engineering · Browser Automation",
    title: "AI-Powered Test Automation Agent",
    headline: "From test intent to executable automation.",
    status: "Prototype",
    statusBadge: "R&D Prototype / Internal Tool",
    summary:
      "An AI-powered test automation agent designed to interpret test requirements and test-case templates, navigate a target web application, inspect UI elements, identify suitable locators, and generate automation code.",
    problem:
      "Traditional automation authoring can require repetitive requirement interpretation, DOM inspection, locator selection, and boilerplate coding. This creates friction between a documented test scenario and an executable automated check.",
    approach:
      "The solution explores a pipeline that connects test requirements with application context. It interprets the requested workflow, navigates the application, examines available UI information, identifies candidate locators, and produces automation code.",
    pipeline: [
      {
        step: 1,
        title: "Test Requirement",
        subtext: "User Story / Template",
        description:
          "Accepts user story criteria, acceptance conditions, or standardized test-case templates.",
      },
      {
        step: 2,
        title: "AI Interpretation",
        subtext: "Intent & Action Parsing",
        description:
          "Extracts user intent, sequence of steps, state preconditions, and expected validation outcomes.",
      },
      {
        step: 3,
        title: "Application Navigation",
        subtext: "Target Traversal",
        description:
          "Orchestrates browser navigation through the target web application workflow.",
      },
      {
        step: 4,
        title: "UI Discovery",
        subtext: "DOM & Accessibility Scan",
        description:
          "Inspects rendered DOM nodes, interactive element boundaries, and accessibility tree data.",
      },
      {
        step: 5,
        title: "Locator Selection",
        subtext: "Resilient Selector Scoring",
        description:
          "Evaluates candidate CSS/XPath selectors and reliability signals to pick stable targets.",
      },
      {
        step: 6,
        title: "Code Generation",
        subtext: "Executable Script Output",
        description:
          "Synthesizes clean, framework-ready C# automation code ready for engineer review and execution.",
      },
    ],
    engineeringThemes: [
      "AI-assisted test engineering",
      "Browser automation",
      "DOM analysis",
      "Locator discovery",
      "C# code generation",
    ],
    technologies: [
      "AI Automation Agents",
      "DOM Heuristic Engines",
      "Automated Locator Discovery",
      "Contextual Intent Parsing",
      "C# Script Synthesis",
      "Selenium WebDriver",
    ],
    outcomes: [
      "Designed to reduce repetitive locator discovery and test-script authoring for supported workflows.",
      "Demonstrates practical transition from natural-language specification to structured automation code.",
      "Reduces manual element inspection and boilerplate test scaffolding.",
    ],
    confidentialityNote:
      "Specific proprietary AI models, private endpoints, and internal infrastructure are intentionally not disclosed.",
    isFlagship: true,
  },
  {
    id: "intelligent-defect-reporting",
    number: "02",
    category: "Developer Tooling · Browser Diagnostics",
    title: "Intelligent Defect Reporting Platform",
    headline: "Turn browser activity into actionable diagnostic context.",
    status: "Internal Tool",
    statusBadge: "Internal Engineering Tool",
    summary:
      "A browser-based engineering utility that captures testing context—including user actions, console errors, network activity, and relevant application diagnostics—and organizes it into structured defect information for Jira.",
    problem:
      "Defect reports can lack clear reproduction steps and diagnostic evidence. Developers may need to spend additional time reproducing an issue and collecting logs or network details.",
    approach:
      "The browser utility records relevant interaction context during testing. When a defect is reported, it assembles a chronological account of user actions and available diagnostics, then structures the information for Jira defect creation.",
    workflow: [
      {
        step: 1,
        title: "User Interaction",
        subtext: "Natural Testing",
        description:
          "Tester interacts with the web application during manual or exploratory test sessions.",
      },
      {
        step: 2,
        title: "Action Recording",
        subtext: "Event Buffering",
        description:
          "Browser utility continuously records relevant user clicks, typing, navigation, and state shifts.",
      },
      {
        step: 3,
        title: "Diagnostic Layer",
        subtext: "Console & Telemetry",
        description:
          "Diagnostic layer captures console errors, uncaught exceptions, and failing network HTTP payloads.",
      },
      {
        step: 4,
        title: "Report Builder",
        subtext: "Structured Context",
        description:
          "Assembles chronological reproduction steps and attaches relevant diagnostic evidence.",
      },
      {
        step: 5,
        title: "Jira Integration",
        subtext: "REST API Ticket Creation",
        description:
          "Dispatches a rich, structured defect ticket directly into Jira through secure REST APIs.",
      },
    ],
    engineeringThemes: [
      "Browser extension architecture",
      "JavaScript / DOM events",
      "Network diagnostics",
      "Console logs",
      "Jira REST API",
    ],
    technologies: [
      "Browser Extension Architecture",
      "JavaScript / DOM Events",
      "Network Telemetry Inspection",
      "Console Diagnostics",
      "Jira REST API",
      "Telemetry Buffering",
    ],
    outcomes: [
      "Designed to improve defect reproducibility and reduce time spent manually documenting diagnostic context.",
      "Eliminates defect bounce loops between QA testers and core developers.",
      "Provides developers with immediate stack traces and network logs on first submission.",
    ],
    confidentialityNote:
      "Internal service endpoints and proprietary integrations are not disclosed.",
  },
  {
    id: "enterprise-automation-framework",
    number: "03",
    category: "Software Architecture · Enterprise Engineering",
    title: "Enterprise Automation Framework",
    headline: "Automation architecture built for reuse, not just execution.",
    status: "Enterprise Architecture",
    statusBadge: "Enterprise Production Architecture",
    summary:
      "A modular automation architecture using C#, Selenium WebDriver, and NUnit, with UI, API, and SQL Server validation integrated into a reusable testing approach.",
    problem:
      "Enterprise automation can become difficult to maintain when scripts duplicate locators, mix test intent with implementation, rely on fragile synchronization, or lack consistent execution and reporting patterns.",
    approach:
      "The framework separates test scenarios from browser orchestration and shared components. It uses reusable page abstractions, configuration management, synchronization utilities, API clients, and database validation to support maintainable end-to-end checks.",
    architectureLayers: [
      {
        layer: "Layer 01: Test Specification",
        components: ["NUnit Fixtures", "Data-Driven Scenarios", "Test Assertions"],
        description:
          "Declarative business intent decoupled from DOM or underlying network mechanisms.",
      },
      {
        layer: "Layer 02: Framework Core",
        components: ["Driver Lifecycle", "Configuration Management", "Synchronization Engine"],
        description:
          "Thread-safe browser lifecycle management with explicit auto-synchronization guards.",
      },
      {
        layer: "Layer 03: Reusable Components",
        components: ["Page Abstractions (POM)", "REST API Clients", "SQL Server Validation"],
        description:
          "High-reusability modules that prevent locator duplication and verify data consistency.",
      },
      {
        layer: "Layer 04: Execution",
        components: ["Parallel Test Execution", "Failure Evidence", "Runtime Error Handling"],
        description:
          "High-throughput concurrent test execution with automated screenshot and state capture.",
      },
      {
        layer: "Layer 05: Integration",
        components: ["CI/CD Pipeline Feedback", "Issue Synchronization", "Quality Reporting"],
        description:
          "Direct integration into Azure DevOps/Jenkins and automated issue syncing to Jira/Rally.",
      },
    ],
    engineeringThemes: [
      "C# / .NET",
      "Selenium WebDriver",
      "NUnit",
      "REST APIs",
      "SQL Server",
      "CI/CD Integration",
      "Jira / Rally",
    ],
    technologies: [
      "C#",
      ".NET",
      "Selenium WebDriver",
      "NUnit",
      "REST APIs",
      "SQL Server",
      "Azure DevOps",
      "Jenkins",
      "Jira / Rally",
    ],
    outcomes: [
      "Approximately 50% reduction in test-script development time through reusable components.",
      "Enabled 20+ manual testers to execute automated suites through no-code tooling.",
      "Sustained stable regression execution across enterprise releases.",
    ],
    confidentialityNote:
      "Internal class structures and proprietary client configurations are represented at an architectural level to preserve intellectual property.",
  },
];

export const LOW_CODE_ENABLEMENT: CaseStudy = {
  id: "low-code-automation-enablement",
  number: "04",
  category: "Internal Platforms · Workflow Engineering",
  title: "Low-Code Automation Enablement",
  headline: "Making automation accessible beyond code authors.",
  status: "Internal Platform",
  statusBadge: "Internal Platform / Enablement",
  summary:
    "Internal low-code solutions designed to let manual testers create or execute automated checks through an approachable interface, reducing the need for every tester to write automation code.",
  problem:
    "Automation adoption can be limited when test execution depends on a small group of engineers who write and maintain scripts.",
  approach:
    "Reusable automation capabilities are exposed through simpler workflows and interfaces so a wider testing group can participate in automated execution.",
  engineeringThemes: [
    "No-code / low-code tooling",
    "Self-service test execution",
    "Reusable action blocks",
    "Cross-functional enablement",
  ],
  technologies: [
    "Low-Code Systems",
    "Selenium Abstractions",
    "Action Block DSL",
    "Self-Service Runner",
    "Jira Integration",
  ],
  outcomes: [
    "Enabled 20+ manual testers to independently execute automated tests.",
    "Expanded automation adoption beyond dedicated automation engineers.",
    "Accelerated team-wide regression test turnaround.",
  ],
  confidentialityNote:
    "Proprietary workflow interfaces and internal orchestration details are abstracted.",
};
