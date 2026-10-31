export interface WorkflowStep {
  step: number;
  title: string;
  subtext: string;
  description: string;
  technicalNote?: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  badge: string;
  headline: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  engineeringDetails: string[];
  workflow: WorkflowStep[];
  architectureLayers?: {
    layer: string;
    components: string[];
    description: string;
  }[];
  technologies: string[];
  outcomes: string[];
  confidentialityNote?: string;
  isPrototypeOrAgent?: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ai-automation-agent",
    number: "01",
    badge: "AI Test Engineering · Autonomous Agent",
    title: "AI-Powered Test Automation Agent",
    headline: "From Test Requirements to Executable Automation.",
    summary:
      "An intelligent automation agent designed to ingest natural language test specifications and test-case templates, navigate target web applications autonomously, discover reliable UI locators, and synthesize robust executable test automation code.",
    problem:
      "Traditional test automation authoring is manual, time-intensive, and brittle. Engineers spend substantial hours manually inspecting DOM trees, hand-crafting locators, and writing boilerplate automation code for repetitive application flows. When requirements shift, scripts require tedious line-by-line maintenance.",
    approach:
      "Architected an agentic pipeline where high-level requirements are interpreted semantically, paired with live application DOM analysis to discover stable locators, and automatically converted into clean, maintainable automation scripts following standardized framework patterns.",
    engineeringDetails: [
      "Natural language requirement and test-case template interpretation into structured action sequences.",
      "Autonomous application navigation orchestrating dynamic user interaction flows.",
      "Context-aware UI element discovery leveraging DOM hierarchy, attributes, and accessibility characteristics.",
      "Intelligent locator heuristic engine synthesizing resilient, drift-resistant selector strategies.",
      "Automated source code generation outputting clean, framework-ready test scripts.",
      "Technical implementation note: Proprietary internal implementation; specific model weights, backend orchestration protocols, and API connectors remain enterprise confidential.",
    ],
    workflow: [
      {
        step: 1,
        title: "Test Requirement",
        subtext: "Specification & Templates",
        description:
          "Accepts user story criteria, manual test cases, or structured test-case templates.",
      },
      {
        step: 2,
        title: "AI Interpretation",
        subtext: "Intent Parsing & Planning",
        description:
          "Extracts target actions, expected outcomes, state pre-conditions, and validation assertions.",
      },
      {
        step: 3,
        title: "Application Navigation",
        subtext: "Autonomous Flow Traversal",
        description:
          "Launches target application session and navigates through the required business journey.",
      },
      {
        step: 4,
        title: "UI Element Discovery",
        subtext: "Live DOM & Accessibility Scan",
        description:
          "Inspects rendered elements, interactive controls, and visual boundaries in real time.",
      },
      {
        step: 5,
        title: "Locator Identification",
        subtext: "Resilient Selector Heuristics",
        description:
          "Evaluates uniqueness, stability, and hierarchical resilience to select optimal locators.",
      },
      {
        step: 6,
        title: "Automation Code Generation",
        subtext: "Framework-Ready Script Output",
        description:
          "Synthesizes clean, modular test scripts compatible with enterprise test frameworks.",
      },
    ],
    technologies: [
      "AI Automation Agents",
      "DOM Heuristic Engines",
      "Automated Locator Synthesis",
      "Contextual Intent Parsing",
      "C# Script Generation",
      "Test Architecture",
    ],
    outcomes: [
      "Demonstrated ability to transition directly from functional requirements to working automation code.",
      "Eliminated manual DOM hunting and repetitive boilerplate scripting for covered workflows.",
      "Pioneered a forward-looking paradigm for intelligent, assisted test authoring.",
    ],
    confidentialityNote:
      "Enterprise internal project. Specific proprietary AI model architectures, fine-tuned endpoints, and private infrastructure have been abstracted to honor confidentiality.",
    isPrototypeOrAgent: true,
  },
  {
    id: "intelligent-defect-reporting",
    number: "02",
    badge: "Developer Tooling · Browser Diagnostics",
    title: "Intelligent Defect Reporting Platform",
    headline: "Turning Browser Activity into Actionable Defects.",
    summary:
      "A browser-integrated engineering utility that captures full-fidelity user interaction sequences, console logs, network payloads, and diagnostic states to automatically formulate perfectly structured defect records directly in Jira.",
    problem:
      "Defect reporting across distributed QA and business testing teams is often inconsistent, incomplete, and missing critical diagnostic traces. Developers routinely struggle with 'cannot reproduce' tickets due to missing reproduction steps, omitted console exceptions, or untracked asynchronous API failures.",
    approach:
      "Developed a browser-based diagnostic extension that operates unobtrusively during testing. Upon encountering an issue, it gathers the complete chronological context—user gestures, console errors, HTTP request/response metrics, and environmental metadata—and automatically structures a reproducible, rich ticket in Jira.",
    engineeringDetails: [
      "Client-side event listener capturing chronological user gestures, navigation events, and input state changes.",
      "Diagnostic log buffering capturing uncaught JavaScript exceptions, warnings, and network waterfall logs.",
      "Network payload introspection logging failing API status codes, response headers, and latency metrics.",
      "Automated markdown-formatted reproduction step generator.",
      "Seamless REST integration with Jira API to dispatch structured defect payloads with attached telemetry artifacts.",
    ],
    workflow: [
      {
        step: 1,
        title: "User Action",
        subtext: "Natural Testing Interaction",
        description:
          "Tester navigates and interacts with the web application under test during exploratory or manual runs.",
      },
      {
        step: 2,
        title: "Browser Capture",
        subtext: "Continuous Event Buffering",
        description:
          "Extension tracks clicks, form entries, page transitions, and browser state in an in-memory ring buffer.",
      },
      {
        step: 3,
        title: "Diagnostic Collection",
        subtext: "Logs, Network & Console",
        description:
          "Gathers full console error traces, failed HTTP status codes, response payloads, and environmental metadata.",
      },
      {
        step: 4,
        title: "Defect Structuring",
        subtext: "Automated Ticket Synthesis",
        description:
          "Compiles chronological reproduction steps, expected vs actual behavior, and technical diagnostics.",
      },
      {
        step: 5,
        title: "Jira Integration",
        subtext: "Direct REST API Dispatch",
        description:
          "Instantly creates formatted Jira issues with pre-populated severity, priority, and diagnostic attachments.",
      },
    ],
    technologies: [
      "Browser Extension Architecture",
      "JavaScript / DOM Events",
      "Network Telemetry Inspection",
      "Jira REST API",
      "Diagnostic Log Processing",
      "QA Productivity Tooling",
    ],
    outcomes: [
      "Dramatically reduced the time required for testers to document complex defect tickets.",
      "Substantially lowered defect bounce rates by providing developers with full reproduction telemetry on first submission.",
      "Bridged the communication divide between manual testers and core software engineering teams.",
    ],
    confidentialityNote:
      "Internal enterprise tool developed to accelerate QA workflows. Specific backend service endpoints and proprietary system integrations remain confidential.",
  },
  {
    id: "enterprise-automation-framework",
    number: "03",
    badge: "Core Architecture · Scalable Engineering",
    title: "Enterprise Automation Framework",
    headline: "Building Automation That Scales Beyond Individual Test Scripts.",
    summary:
      "A modular, multi-tier enterprise test automation architecture engineered in C#, Selenium WebDriver, and NUnit, integrating UI, REST APIs, and SQL Server databases into a unified, high-reliability execution pipeline.",
    problem:
      "Enterprise systems with multiple interconnected platforms frequently suffer from fragmented test automation scripts, flaky synchronization, locator duplication, and brittle tests that take too long to author, execute, and maintain across release cycles.",
    approach:
      "Architected a layered, reusable enterprise automation framework separating test logic from driver orchestration, encapsulating resilient Page Object wrappers, embedding dynamic synchronization, and integrating backend database and API validations into cohesive end-to-end regression suites.",
    engineeringDetails: [
      "Layered architecture strictly separating test specifications, reusable framework components, execution engines, and reporting adapters.",
      "Resilient Selenium WebDriver driver management with auto-synchronization and custom retry policies.",
      "Dual UI and API automation engines enabling fast-feedback API validations preceding heavyweight UI executions.",
      "Deep SQL Server database validation library verifying transactional integrity across asynchronous workflows.",
      "Full CI/CD pipeline integration with automated execution triggers, artifact archival, and Jira issue tracking.",
      "Designed no-code automation abstractions that enabled 20+ manual testers to independently author and trigger automated regression suites.",
    ],
    workflow: [
      {
        step: 1,
        title: "Test Layer",
        subtext: "NUnit Test Specs & No-Code DSL",
        description:
          "High-level business scenarios and assertions authored in C# or via no-code keyword interfaces.",
      },
      {
        step: 2,
        title: "Automation Framework",
        subtext: "Core Architecture & Abstractions",
        description:
          "Base test fixtures, configuration injectors, lifecycle hooks, and cross-browser driver factory.",
      },
      {
        step: 3,
        title: "Reusable Components",
        subtext: "Page Objects, API & DB Modules",
        description:
          "Standardized UI component wrappers, RESTful API client libraries, and SQL query helpers.",
      },
      {
        step: 4,
        title: "Execution Engine",
        subtext: "Parallel Runner & Sync Guards",
        description:
          "Orchestrates parallel test execution, explicit waits, dynamic synchronization, and retry mechanisms.",
      },
      {
        step: 5,
        title: "Reporting & Integration",
        subtext: "CI/CD Gates & Jira Dashboards",
        description:
          "Dispatches rich execution telemetry, failure screenshots, and test results directly to Jira/Azure DevOps.",
      },
    ],
    architectureLayers: [
      {
        layer: "Layer 01: Test Specification",
        components: ["NUnit Test Fixtures", "No-Code Keyword Scenarios", "Data-Driven Test Providers"],
        description: "Declarative test intent decoupled from DOM or underlying network mechanisms.",
      },
      {
        layer: "Layer 02: Framework Core",
        components: ["Driver Lifecycle Factory", "Configuration & Environment Manager", "Synchronization Engine"],
        description: "Standardized orchestration handling cross-browser lifecycles and thread-safe execution.",
      },
      {
        layer: "Layer 03: Reusable Domain Libraries",
        components: ["Page Object Models", "C# API Client Handlers", "SQL Server Data Validation Helpers"],
        description: "Shared engineering components eliminating duplicate code and locator drift.",
      },
      {
        layer: "Layer 04: Execution & CI/CD Telemetry",
        components: ["Azure DevOps / Jenkins Pipelines", "Jira & Rally Sync Services", "Real-time Quality Dashboards"],
        description: "Continuous feedback loops gating deployments and surfacing defect trends.",
      },
    ],
    technologies: [
      "C#",
      ".NET",
      "Selenium WebDriver",
      "NUnit",
      "Postman / REST APIs",
      "SQL Server",
      "Azure DevOps",
      "Jenkins",
      "Jira",
      "Rally",
    ],
    outcomes: [
      "Reported approximately 50% reduction in test script development time through component reusability.",
      "Enabled 20+ manual testers to independently author and trigger automated test suites via no-code tooling.",
      "Delivered reliable regression coverage across high-frequency enterprise release cycles.",
    ],
    confidentialityNote:
      "Enterprise framework architecture implemented across production systems. Internal class structures and proprietary client configurations are represented at an architectural level to preserve intellectual property.",
  },
];
