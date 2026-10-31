export interface LabProject {
  id: string;
  name: string;
  tagline: string;
  category: "Browser Automation" | "AI & Test Scaffolding" | "Developer Productivity" | "Protocol R&D";
  status: "Active Exploration" | "Working Prototype" | "Research & Evaluation" | "Ongoing Study";
  description: string;
  keyInsights: string[];
  technologies: string[];
  disclaimer: string;
  githubPlaceholder: string;
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "playwright-csharp-lab",
    name: "Playwright with C# Exploration",
    tagline: "Evaluating Next-Gen Browser Drivers on the .NET Runtime",
    category: "Browser Automation",
    status: "Active Exploration",
    description:
      "A dedicated personal testbed benchmarking Microsoft Playwright's C# bindings against traditional WebDriver architectures. Exploring auto-waiting semantics, isolated browser contexts, tracing artifacts, and bidirectional protocol interactions.",
    keyInsights: [
      "Testing auto-waiting heuristics against dynamic Single Page Applications (SPAs).",
      "Evaluating multi-tab and multi-context parallel isolation without additional container overhead.",
      "Exploring Playwright Trace Viewer for deterministic root-cause analysis.",
    ],
    technologies: ["Playwright (.NET)", "C#", ".NET Core", "Chromium DevTools", "NUnit"],
    disclaimer: "Personal hands-on experimentation and research; not an enterprise employer engagement.",
    githubPlaceholder: "https://github.com/dheerajvemula-dev/playwright-csharp-experiments",
  },
  {
    id: "ai-prompt-scaffold",
    name: "AI-Assisted Test Scenario Generator",
    tagline: "Prompt Patterns for Generating Complex Test Vectors",
    category: "AI & Test Scaffolding",
    status: "Working Prototype",
    description:
      "A prototype tool exploring structured prompt engineering methodologies to expand concise acceptance criteria into combinatorial test permutations, boundary value sets, and edge-case test matrices.",
    keyInsights: [
      "System prompt architectures tailored for SDET and test design techniques.",
      "Structured JSON schema outputs ensuring deterministic parser compatibility.",
      "Automated generation of equivalence partitioning test tables.",
    ],
    technologies: ["LLM Prompt Engineering", "JSON Schema", "TypeScript", "SDET Methodology"],
    disclaimer: "Independent engineering exploration into LLM utilities for quality engineers.",
    githubPlaceholder: "https://github.com/dheerajvemula-dev/ai-test-scaffold-prototype",
  },
  {
    id: "cdp-network-interceptor",
    name: "CDP Network & Diagnostics Testbed",
    tagline: "Direct Chrome DevTools Protocol Telemetry for QA",
    category: "Protocol R&D",
    status: "Research & Evaluation",
    description:
      "Investigating direct Chrome DevTools Protocol (CDP) hooks to capture granular network waterfalls, mock intermittent 500/503 HTTP responses, throttle network conditions, and validate WebSocket payloads during end-to-end automation runs.",
    keyInsights: [
      "Network mocking without third-party proxy daemons.",
      "Real-time interception of outgoing HTTP headers and security tokens.",
      "Automated capture of HAR files alongside failed test executions.",
    ],
    technologies: ["Chrome DevTools Protocol", "C# CDP Handlers", "Network Throttling", "HAR Telemetry"],
    disclaimer: "Experimental laboratory prototype exploring modern protocol hooks.",
    githubPlaceholder: "https://github.com/dheerajvemula-dev/cdp-diagnostic-interceptor",
  },
  {
    id: "dev-productivity-cli",
    name: "Developer QA Velocity Utilities",
    tagline: "Lightweight Scripts for Rapid Data Synthesis & Local Validation",
    category: "Developer Productivity",
    status: "Working Prototype",
    description:
      "A curated collection of developer scripts and command-line utilities built to streamline local test environment setup, mock data generation, and rapid API endpoint health checks before full suite execution.",
    keyInsights: [
      "Synthetic test data generators producing localized database records.",
      "Pre-flight health-check scripts validating service dependencies.",
      "Automated diff utilities for comparing expected and actual API JSON responses.",
    ],
    technologies: ["PowerShell", "C# CLI", "REST APIs", "SQL Data Mocks"],
    disclaimer: "Personal tooling developed to eliminate friction during local test engineering.",
    githubPlaceholder: "https://github.com/dheerajvemula-dev/qa-velocity-scripts",
  },
];
