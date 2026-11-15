export interface CapabilityItem {
  name: string;
  detail: string;
}

export interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  capabilities: CapabilityItem[];
  technologies: string[];
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "engineering-tools",
    number: "01",
    title: "Engineering Tools & Platforms",
    subtitle: "Internal Tools & Developer Productivity",
    description:
      "Building internal tools, utilities, browser extensions, and workflow integrations that remove repetitive work and make useful capabilities accessible to more people.",
    focusAreas: [
      "Internal tools",
      "Developer productivity",
      "Browser extensions",
      "Workflow integration",
      "Low-code platforms",
    ],
    capabilities: [
      {
        name: "Browser Diagnostic Extensions",
        detail:
          "Telemetry tools recording user interaction steps, console logs, and network events into structured, reproducible issue reports.",
      },
      {
        name: "Low-Code & Self-Service Tooling",
        detail:
          "Accessible interfaces and abstractions enabling manual testers and team members to author and execute automated suites without code friction.",
      },
      {
        name: "Workflow & ALM Bridges",
        detail:
          "Seamless background utilities connecting client submissions and test outputs directly to Jira and Rally through robust REST APIs.",
      },
      {
        name: "Developer Velocity Utilities",
        detail:
          "Lightweight command-line scripts and mock utilities for rapid local environment checks, synthetic data generation, and API diffing.",
      },
    ],
    technologies: [
      "Browser Extensions",
      "JavaScript / DOM Events",
      "REST APIs",
      "Jira / Rally APIs",
      "PowerShell",
      "C# CLI",
      "Low-Code Platforms",
    ],
  },
  {
    id: "ai-intelligent-systems",
    number: "02",
    title: "AI & Intelligent Systems",
    subtitle: "Applied AI & Agentic Workflows",
    description:
      "Exploring practical AI applications that connect natural-language intent with structured engineering workflows, including AI-assisted test design and automation generation.",
    focusAreas: [
      "AI-assisted workflows",
      "LLM integration",
      "Agentic prototypes",
      "Test generation",
      "Structured outputs",
    ],
    capabilities: [
      {
        name: "Requirement-to-Code Pipeline",
        detail:
          "Autonomous workflows interpreting user stories and templates to navigate target apps and synthesize executable code.",
      },
      {
        name: "Intelligent Locator Discovery",
        detail:
          "Heuristic DOM analysis examining visual boundaries, accessibility trees, and structural stability to generate resilient selectors.",
      },
      {
        name: "AI Test Scenario Synthesis",
        detail:
          "Prompt architectures expanding brief acceptance criteria into combinatorial edge cases and JSON schema-constrained test matrices.",
      },
      {
        name: "Computer Vision UI Validation",
        detail:
          "Pixel-differential image comparison models detecting unexpected visual regressions and layout shifts across viewport breakpoints.",
      },
    ],
    technologies: [
      "AI Automation Agents",
      "LLM Prompting",
      "JSON Schema",
      "DOM Heuristics",
      "Computer Vision",
      "TypeScript",
      "Python Prototyping",
    ],
  },
  {
    id: "software-automation-architecture",
    number: "03",
    title: "Software & Automation Architecture",
    subtitle: "Clean Abstractions & Scalable Execution",
    description:
      "Designing reusable, maintainable systems across browser, API, and data layers, with an emphasis on clean abstractions, reliability, and scalable execution.",
    focusAreas: [
      "C# / .NET",
      "Selenium",
      "NUnit",
      "Playwright exploration",
      "REST APIs",
      "SQL Server",
    ],
    capabilities: [
      {
        name: "Layered Architectural Patterns",
        detail:
          "Strict separation of concerns isolating test intent, Page Object Models, configuration management, and execution engines.",
      },
      {
        name: "Resilient Synchronization Core",
        detail:
          "Dynamic polling guards, explicit waiting policies, and custom stale-element recovery replacing arbitrary sleep anti-patterns.",
      },
      {
        name: "High-Concurrency Parallel Harnesses",
        detail:
          "Thread-safe driver factories engineered for concurrent test runner execution across distributed CI/CD grid nodes.",
      },
      {
        name: "Full-Stack Data & API Validation",
        detail:
          "Integrated RESTful client handlers and direct SQL Server transactional verification ensuring end-to-end data integrity.",
      },
    ],
    technologies: [
      "C#",
      ".NET",
      "Selenium WebDriver",
      "NUnit",
      "Playwright .NET",
      "REST APIs",
      "SQL Server",
      "Object-Oriented Design",
    ],
  },
  {
    id: "quality-delivery-engineering",
    number: "04",
    title: "Quality & Delivery Engineering",
    subtitle: "Enterprise Delivery & Regression Strategy",
    description:
      "Applying quality engineering practices across the development lifecycle, helping teams improve feedback, regression confidence, diagnostics, and delivery workflows.",
    focusAreas: [
      "Test strategy",
      "UI / API / database validation",
      "CI/CD integration",
      "Regression engineering",
      "Defect diagnostics",
    ],
    capabilities: [
      {
        name: "Shift-Left Quality Strategy",
        detail:
          "Partnering early in sprint planning and design stages to establish testability, risk profiles, and acceptance test vectors.",
      },
      {
        name: "Continuous CI/CD Delivery Gates",
        detail:
          "Automated headless regression checks integrated into Azure DevOps and Jenkins pipelines triggered on PR commits.",
      },
      {
        name: "Defect Diagnostics & Triage",
        detail:
          "Rapid root-cause triage isolating whether issues stem from frontend state drift, downstream API failures, or database schemas.",
      },
      {
        name: "Zero Defect Leakage Governance",
        detail:
          "Disciplined test pyramids protecting critical enterprise business workflows and maintaining zero critical production escapes.",
      },
    ],
    technologies: [
      "Azure DevOps",
      "Jenkins",
      "GitHub Actions",
      "Jira",
      "Rally",
      "Continuous Testing",
      "Risk-Based Testing",
    ],
  },
];
