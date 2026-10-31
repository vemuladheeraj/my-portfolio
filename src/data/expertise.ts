export interface CapabilityItem {
  name: string;
  detail: string;
}

export interface ExpertiseDomain {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: CapabilityItem[];
  technologies: string[];
  badge?: string;
  importantNote?: string;
}

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: "automation-architecture",
    number: "01",
    title: "Automation Architecture",
    subtitle: "Enterprise Framework Engineering",
    description:
      "Designing modular, maintainable, and high-throughput automation infrastructures engineered for multi-tier enterprise systems.",
    capabilities: [
      {
        name: "Test Automation Architecture",
        detail: "Decoupled architectural patterns separating test intent, business logic, element interaction, and test harness execution.",
      },
      {
        name: "Reusable Framework Design",
        detail: "Custom core libraries standardizing driver management, dynamic synchronization, config binding, and robust error recovery.",
      },
      {
        name: "Scalable Automation Solutions",
        detail: "Architected test suites structured for high concurrency, parallel test runner execution, and enterprise cross-browser environments.",
      },
      {
        name: "Automation Strategy & Governance",
        detail: "Framework maintainability guidelines, coding standards, peer review checklists, and regression governance across distributed engineering teams.",
      },
      {
        name: "Framework Maintainability",
        detail: "Self-documenting APIs and fluent page-object wrappers minimizing locator drift and routine maintenance overhead.",
      },
      {
        name: "Automation Governance",
        detail: "Standardized quality gates, execution policies, and automation lifecycle oversight across multi-squad programs.",
      },
    ],
    technologies: ["C#", "Selenium WebDriver", "NUnit", "MSTest", ".NET Core", "Object-Oriented Design"],
  },
  {
    id: "ai-driven-testing",
    number: "02",
    title: "AI-Driven Test Engineering",
    subtitle: "Intelligent Testing & Automation Agents",
    description:
      "Pioneering autonomous quality tooling, intelligent locator resolution heuristics, and requirement-to-code pipelines.",
    capabilities: [
      {
        name: "AI-Powered Test Automation Agents",
        detail: "Autonomous workflow agents that convert human-readable test requirements and templates directly into executable automation scripts.",
      },
      {
        name: "Requirement-to-Automation Workflows",
        detail: "Parsing natural language test specifications and extracting structured interaction steps with semantic intent verification.",
      },
      {
        name: "Intelligent Locator Discovery",
        detail: "Context-aware DOM inspection algorithms evaluating hierarchy, accessibility trees, and visual attributes to synthesize resilient selectors.",
      },
      {
        name: "AI-Assisted Test Generation",
        detail: "Generative prompt patterns for synthesizing edge-case test combinations, boundary scenarios, and exploratory test vectors.",
      },
      {
        name: "AI-Assisted QA Utilities",
        detail: "Internal tooling accelerating engineer onboarding, test data generation, and rapid scenario scaffolding.",
      },
      {
        name: "Visual Validation & Image Comparison",
        detail: "Computer vision and pixel-differential heuristics detecting unintended UI regressions and visual anomalies across viewport configurations.",
      },
    ],
    technologies: [
      "Autonomous Agents",
      "LLM Integration",
      "Prompt Engineering",
      "DOM Heuristics",
      "Visual Regression",
      "Automated Locator Synthesis",
    ],
  },
  {
    id: "quality-strategy",
    number: "03",
    title: "Quality Engineering Strategy",
    subtitle: "Full-Stack Strategy & Enterprise Integration",
    description:
      "Holistic quality governance spanning multi-tier application surfaces, no-code democratized testing, and continuous delivery pipelines.",
    capabilities: [
      {
        name: "UI, API & Database Testing",
        detail: "Unified validation strategies integrating frontend user flows with deep transactional backend database and RESTful API state verification.",
      },
      {
        name: "End-to-End Business Process Testing",
        detail: "Mapping and executing complex multi-system enterprise journeys spanning asynchronous processing and third-party gateways.",
      },
      {
        name: "Regression Strategy & Optimization",
        detail: "Risk-based testing matrices, smoke test prioritization, and intelligent regression suite segmentation.",
      },
      {
        name: "Integration Testing",
        detail: "Comprehensive contract validation between distributed microservices and enterprise legacy systems.",
      },
      {
        name: "No-Code Automation Enablement",
        detail: "Engineered intuitive keyword and configuration-driven interfaces enabling 20+ manual testers to author and run automated tests independently.",
      },
      {
        name: "Quality Dashboards & CI/CD",
        detail: "Real-time visibility into test health, defect trend analytics, and automated pipeline gates in Azure DevOps and Jenkins.",
      },
      {
        name: "Defect Management & Triage",
        detail: "Systematic root cause analysis, automated triage pipelines, and bidirectional tracking with Jira and Rally.",
      },
    ],
    technologies: [
      "Postman",
      "C# API Automation",
      "SQL Server",
      "Azure DevOps",
      "Jenkins",
      "Jira",
      "Rally",
      "RESTful APIs",
    ],
  },
  {
    id: "engineering-experiments",
    number: "04",
    title: "Engineering Experiments",
    subtitle: "R&D, Modern Tooling & Prototypes",
    description:
      "Continuous technical experimentation exploring modern browser protocols, developer ergonomics, and next-generation testing frameworks.",
    badge: "Personal R&D Testbed",
    importantNote:
      "Playwright and modern tooling in this section reflect personal hands-on experimentation and research, not enterprise production engagements.",
    capabilities: [
      {
        name: "Playwright with C# (Personal Hands-on Experimentation)",
        detail: "Deep exploration of Playwright's .NET bindings, async event loops, auto-waiting mechanisms, and multi-context test execution.",
      },
      {
        name: "Modern Browser Automation",
        detail: "Investigating Chrome DevTools Protocol (CDP), network request interception, WebSocket traffic inspection, and storage state mocking.",
      },
      {
        name: "AI-Assisted Software Development",
        detail: "Benchmarking code generation, semantic search for test codebases, and LLM-assisted code refactoring patterns.",
      },
      {
        name: "Technical Prototypes",
        detail: "Rapid proof-of-concept harnesses evaluating emerging open-source libraries and automated reporting engines.",
      },
      {
        name: "Developer Tooling",
        detail: "Custom productivity CLI scripts, browser helper extensions, and diagnostic capture utilities designed for engineer velocity.",
      },
    ],
    technologies: [
      "Playwright (.NET)",
      "Chromium DevTools Protocol",
      "C# Async / Await",
      "Node.js / TS Prototypes",
      "Browser Extension Architecture",
    ],
  },
];
