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

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const RESUME_SKILLS: SkillCategory[] = [
  {
    category: "Automation Architecture & Strategy",
    skills: [
      "Test Automation Architecture",
      "Test Automation Strategy",
      "Framework Design",
      "QA Strategy",
      "UI/API/Database Automation",
      "End-to-End Business Process Automation",
      "Reusable & Scalable Frameworks",
      "Automation Governance",
    ],
  },
  {
    category: "Programming Languages",
    skills: ["C#", "Java"],
  },
  {
    category: "UI Automation",
    skills: ["Selenium WebDriver", "Selenium Grid"],
  },
  {
    category: "API Testing",
    skills: ["Postman", "SOAP UI", "C# API Automation", "Rest-Assured"],
  },
  {
    category: "Test Frameworks",
    skills: ["NUnit", "MSTest"],
  },
  {
    category: "Database & SQL",
    skills: ["SQL Server", "SQL"],
  },
  {
    category: "CI/CD & DevOps",
    skills: [
      "Azure DevOps",
      "Jenkins",
      "GitHub",
      "TFS",
      "CI/CD Pipeline Integration",
    ],
  },
  {
    category: "Test Management & ALM",
    skills: ["Jira", "Rally"],
  },
  {
    category: "Automation & Process Improvement",
    skills: ["UiPath", "No-Code Automation", "Business Process Automation"],
  },
  {
    category: "AI & Test Engineering",
    skills: [
      "AI Agents",
      "AI-Assisted Test Automation",
      "Requirement-to-Test Automation",
      "Intelligent Locator Discovery",
      "AI-Assisted QA Utilities",
      "AI-Driven Visual Validation",
      "Image Comparison",
    ],
  },
  {
    category: "Testing & Methodologies",
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Integration Testing",
      "SIT",
      "UAT",
      "Agile",
      "Scrum",
      "Shift-Left Testing",
      "Continuous Testing",
    ],
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: "automation-architecture",
    number: "01",
    title: "Automation Architecture & Strategy",
    subtitle: "Enterprise Framework Engineering",
    description:
      "Designing modular, maintainable, and high-throughput automation infrastructures engineered for multi-tier enterprise systems across UI, API, and database layers.",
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
        name: "UI / API / Database Automation",
        detail: "End-to-end full stack validation spanning Selenium, Postman/C# API automation, and SQL Server data integrity verification.",
      },
      {
        name: "Business Process Automation",
        detail: "Automating enterprise Change Request workflows and administrative bridges using UiPath and custom background services.",
      },
    ],
    technologies: ["C#", "Java", "Selenium WebDriver", "NUnit", "MSTest", "SQL Server", "UiPath"],
  },
  {
    id: "ai-driven-testing",
    number: "02",
    title: "AI-Driven Test Engineering",
    subtitle: "Intelligent Testing & Automation Agents",
    description:
      "Pioneering autonomous quality tooling, intelligent locator resolution heuristics, visual validation, and requirement-to-code pipelines.",
    capabilities: [
      {
        name: "AI-Powered Test Automation Agents",
        detail: "Autonomous workflow agents that convert human-readable test requirements and templates directly into executable automation scripts.",
      },
      {
        name: "Requirement-to-Test Automation",
        detail: "Parsing natural language test specifications, identifying UI elements, and synthesizing executable test actions.",
      },
      {
        name: "Intelligent Locator Discovery",
        detail: "Context-aware DOM inspection evaluating hierarchy, accessibility trees, and visual attributes to synthesize resilient selectors.",
      },
      {
        name: "AI-Assisted QA Utilities",
        detail: "Browser extensions and tooling capturing reproduction steps, user actions, error details, and logs into structured Jira defects.",
      },
      {
        name: "AI-Driven Visual Validation",
        detail: "Capturing UI screenshots through Selenium and detecting layout discrepancies using pixel-differential image comparison.",
      },
      {
        name: "Autonomous Defect Creation",
        detail: "Automated pipelines translating client submissions into structured defects in Rally and Jira without manual overhead.",
      },
    ],
    technologies: [
      "AI Agents",
      "Requirement-to-Code",
      "Intelligent Locators",
      "Visual Validation",
      "Image Comparison",
      "Browser Extensions",
    ],
  },
  {
    id: "quality-strategy",
    number: "03",
    title: "Quality Engineering Strategy",
    subtitle: "Enterprise Delivery & Velocity Governance",
    description:
      "Defining organizational quality gates, risk-based regression prioritization, and shift-left practices across multi-squad programs.",
    capabilities: [
      {
        name: "QA Strategy & Shift-Left",
        detail: "Embedding test automation into sprint planning, user story acceptance criteria, and early design reviews.",
      },
      {
        name: "Release Health Dashboards",
        detail: "Interactive metrics dashboards tracking execution pass-rates, flaky test trends, defect leakage, and deployment readiness.",
      },
      {
        name: "Continuous Testing & CI/CD",
        detail: "Automating headless regression gates within Azure DevOps and Jenkins triggered on pull requests and nightly builds.",
      },
      {
        name: "Defect Triage & Resolution",
        detail: "Cross-functional leadership coordinating between developers, product owners, and business users during UAT and release freezes.",
      },
      {
        name: "End-to-End Business Integration",
        detail: "Validating complex third-party workflows, data pipelines, and high-risk regulatory processes under strict compliance.",
      },
      {
        name: "Zero Defect Leakage",
        detail: "Robust regression suites consistently preventing critical escapes into production environments across enterprise releases.",
      },
    ],
    technologies: [
      "Azure DevOps",
      "Jenkins",
      "GitHub",
      "TFS",
      "Jira",
      "Rally",
      "CI/CD Integration",
    ],
  },
  {
    id: "no-code-automation",
    number: "04",
    title: "Engineering Experiments & No-Code",
    subtitle: "Engineering Experiments & Self-Service Tooling",
    description:
      "Empowering manual testers, business analysts, and domain experts to build and execute automated test suites without code friction.",
    capabilities: [
      {
        name: "No-Code Automation Platforms",
        detail: "Intuitive keyword and action abstraction layers enabling 20+ manual testers to independently author automated suites.",
      },
      {
        name: "Defect Automation Services",
        detail: "Processing client submissions from internal tools and automatically generating structured defect records in ALM platforms.",
      },
      {
        name: "Change Request (CR) Automation",
        detail: "UiPath RPA robots converting manual 2-day submission procedures into automated 2-hour reliable workflows.",
      },
      {
        name: "Modular Component Libraries",
        detail: "Pre-validated test action blocks reducing new test authoring time by ~50% across functional teams.",
      },
      {
        name: "Self-Service Execution Gates",
        detail: "On-demand execution triggers allowing non-technical stakeholders to initiate regression runs and inspect visual reports.",
      },
      {
        name: "Cross-Functional Enablement",
        detail: "Mentoring manual QA analysts into automation contributors, expanding organizational test coverage by 40–50%.",
      },
    ],
    technologies: [
      "No-Code Systems",
      "UiPath RPA",
      "Selenium Abstractions",
      "Jira Integration",
      "Rally Services",
    ],
  },
];
