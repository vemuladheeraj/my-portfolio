export interface LabProject {
  id: string;
  name: string;
  tagline: string;
  category: string;
  status: "Personal Exploration" | "Independent Prototype" | "Technical Research" | "Personal Tooling";
  statusBadge: string;
  description: string;
  topics: string[];
  keyObservations: string[];
  disclaimer: string;
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "playwright-csharp-lab",
    name: "Playwright with C# Exploration",
    tagline: "Evaluating next-generation browser automation on .NET",
    category: "Browser Automation",
    status: "Personal Exploration",
    statusBadge: "Personal Hands-on Exploration",
    description:
      "Evaluating Playwright .NET against traditional WebDriver approaches, including auto-waiting, isolated browser contexts, multi-tab workflows, tracing, and debugging.",
    topics: ["Playwright .NET", "C#", ".NET", "Chromium", "NUnit"],
    keyObservations: [
      "Built-in auto-waiting semantics significantly reduce boilerplate synchronization logic.",
      "Multi-context browser isolation enables faster parallel test spins without process overhead.",
      "Trace Viewer captures comprehensive execution timelines, DOM snapshots, and network calls for deterministic root-cause analysis.",
    ],
    disclaimer:
      "Personal hands-on exploration and research; not an enterprise employer engagement.",
  },
  {
    id: "ai-prompt-scaffold",
    name: "AI-Assisted Test Scenario Generator",
    tagline: "Structured prompt patterns for edge-case test matrices",
    category: "AI & Test Design",
    status: "Independent Prototype",
    statusBadge: "Independent Prototype",
    description:
      "A prototype exploring how concise acceptance criteria can be expanded into structured scenarios, boundary-value sets, and edge-case matrices using LLM prompting and schema-constrained outputs.",
    topics: ["LLM Prompting", "JSON Schema", "TypeScript", "Test Design"],
    keyObservations: [
      "Constraining LLM responses to strict JSON schemas guarantees deterministic test structure.",
      "Expanding boundary conditions mathematically uncovers corner cases missed in initial user stories.",
      "Structured generation produces immediate markdown tables and executable scenario templates.",
    ],
    disclaimer:
      "Independent prototype exploring applied AI for software quality design.",
  },
  {
    id: "cdp-network-interceptor",
    name: "Chrome DevTools Protocol Diagnostics",
    tagline: "Direct protocol hooks for telemetry and request interception",
    category: "Protocol Telemetry",
    status: "Technical Research",
    statusBadge: "Technical Research & Prototype",
    description:
      "Exploring direct browser-protocol capabilities for network inspection, request interception, response mocking, throttling, WebSocket inspection, and HAR capture.",
    topics: ["Chrome DevTools Protocol", "C#", "Network Telemetry", "HAR Capture"],
    keyObservations: [
      "Direct CDP access enables mock responses (404, 500, timeouts) without dedicated proxy daemons.",
      "Programmatic bandwidth throttling simulates flaky 3G/4G connections during UI runs.",
      "Automated HAR export packages complete network waterfalls on test assertion failures.",
    ],
    disclaimer:
      "Technical research into direct browser protocol instrumentation.",
  },
  {
    id: "dev-productivity-cli",
    name: "Developer Productivity Utilities",
    tagline: "Lightweight CLI tooling for local validation and synthetic data",
    category: "Developer Tooling",
    status: "Personal Tooling",
    statusBadge: "Personal Tooling & Experiments",
    description:
      "A collection of lightweight scripts and command-line utilities for local environment checks, synthetic test data, API health checks, and JSON response comparison.",
    topics: ["PowerShell", "C# CLI", "REST APIs", "SQL Data Mocks"],
    keyObservations: [
      "Pre-flight health check scripts verify dependent microservices before kicking off integration runs.",
      "Synthetic data generator seeds mock SQL database rows matching complex relational schemas.",
      "JSON response diff engine highlights schema drift and payload regressions instantly.",
    ],
    disclaimer:
      "Personal utility scripts developed to remove friction from local engineering workflows.",
  },
];
