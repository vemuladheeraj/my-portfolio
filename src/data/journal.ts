export interface ArticleOutlineSection {
  sectionTitle: string;
  points: string[];
}

export interface JournalArticle {
  id: string;
  number: string;
  title: string;
  topic: string;
  status: "Idea" | "Draft" | "Published";
  estimatedReadTime: string;
  summary: string;
  outline: ArticleOutlineSection[];
  keyTakeaways: string[];
  targetAudience: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "scalable-selenium-csharp",
    number: "01",
    title: "Designing scalable Selenium automation frameworks with C#",
    topic: "Architecture & .NET",
    status: "Draft",
    estimatedReadTime: "8 min read (Planned)",
    summary:
      "A deep architectural exploration of how to structure C# Selenium frameworks for enterprise-grade scalability, decoupling test fixtures from underlying WebDriver instances and establishing robust dependency injection patterns.",
    outline: [
      {
        sectionTitle: "I. The Anatomy of Enterprise Test Suites",
        points: [
          "Pitfalls of monolithic test runner classes and static shared state.",
          "Thread safety and ParallelScope considerations in NUnit runners.",
          "Separation of concerns: Page Objects, Fluent Actions, and Assertions.",
        ],
      },
      {
        sectionTitle: "II. Synchronization & Resilient Driver Management",
        points: [
          "Why Thread.Sleep is an anti-pattern and how explicit polling guards work.",
          "Wrapping RemoteWebDriver with custom retry and stale-element handlers.",
          "Clean teardown lifecycles in continuous integration agents.",
        ],
      },
      {
        sectionTitle: "III. Maintainability at Scale",
        points: [
          "Config management via strongly typed appsettings.json in .NET.",
          "Standardized logging with structured event payloads.",
        ],
      },
    ],
    keyTakeaways: [
      "Thread-safe driver factories are essential for reliable parallel test execution in NUnit.",
      "Dynamic polling strategies reduce flakiness by up to 90% compared to arbitrary sleeps.",
      "Decoupled architecture allows upgrading browser engines without rewriting business test logic.",
    ],
    targetAudience: "Engineers, Architects, and .NET Technical Leads",
  },
  {
    id: "engineering-reliable-ui-automation",
    number: "02",
    title: "Engineering reliable UI automation",
    topic: "Engineering Discipline",
    status: "Draft",
    estimatedReadTime: "7 min read (Planned)",
    summary:
      "Why UI tests fail unpredictably, and how disciplined engineering principles—deterministic state setup, locator durability, and synchronization guards—eliminate flakiness.",
    outline: [
      {
        sectionTitle: "I. Root Causes of UI Test Instability",
        points: [
          "Asynchronous state transitions in modern reactive single-page apps.",
          "Network latency variance and third-party script delays.",
          "Brittle CSS/XPath selectors tied to visual layouts instead of semantic contracts.",
        ],
      },
      {
        sectionTitle: "II. Engineering State Determinism",
        points: [
          "Seeding test data via backend APIs rather than slow UI clicks.",
          "Isolating test preconditions so individual failures don't cascade.",
          "Idempotent test design for consistent repeat executions.",
        ],
      },
    ],
    keyTakeaways: [
      "State setup through APIs significantly accelerates suite runtime and removes flaky UI setup paths.",
      "Semantic and accessible locators survive UI redesigns far better than structural DOM paths.",
    ],
    targetAudience: "Full-Stack Developers, SDETs, and Frontend Engineers",
  },
  {
    id: "test-requirements-to-ai-automation",
    number: "03",
    title: "From test requirements to AI-assisted automation",
    topic: "Applied AI",
    status: "Draft",
    estimatedReadTime: "10 min read (Planned)",
    summary:
      "Bridging the divide between user story specifications and executable code through autonomous agents, contextual DOM exploration, and resilient locator synthesis.",
    outline: [
      {
        sectionTitle: "I. The Requirement-to-Code Pipeline",
        points: [
          "Extracting action vectors and assertions from natural language requirements.",
          "Navigating unknown applications using state-space exploration.",
          "Synthesizing structured code instead of ephemeral scripts.",
        ],
      },
      {
        sectionTitle: "II. Safe Agentic Boundaries",
        points: [
          "Human-in-the-loop review vs fully autonomous test authoring.",
          "Preventing hallucinated assertions through schema-enforced outputs.",
        ],
      },
    ],
    keyTakeaways: [
      "AI is most potent as an accelerator for locator discovery and boilerplate synthesis.",
      "Strict schema enforcement is mandatory to prevent hallucinated assertions.",
    ],
    targetAudience: "Solutions Architects, Engineering Managers, and Applied AI Researchers",
  },
  {
    id: "intelligent-defect-reporting",
    number: "04",
    title: "Building useful browser diagnostics for defect reporting",
    topic: "Developer Tooling",
    status: "Idea",
    estimatedReadTime: "6 min read (Planned)",
    summary:
      "How capturing in-flight browser telemetry, console exceptions, and network waterfalls transforms vague bug tickets into reproducible, high-context developer reports.",
    outline: [
      {
        sectionTitle: "I. The Friction of Manual Defect Logging",
        points: [
          "Information asymmetry between testers and developers.",
          "The cost of 'works on my machine' bug bounce loops.",
        ],
      },
      {
        sectionTitle: "II. Real-time Telemetry Collection",
        points: [
          "Capturing console errors, warnings, and network waterfalls automatically.",
          "Formatting reproduction steps chronologically from user interaction events.",
        ],
      },
    ],
    keyTakeaways: [
      "Full network and console telemetry eliminates over 70% of defect triage ambiguity.",
      "Automated Jira payload formatting guarantees consistent bug report standards.",
    ],
    targetAudience: "Engineering Leads, QA Leads, and Internal Tool Developers",
  },
  {
    id: "selenium-vs-playwright-dotnet",
    number: "05",
    title: "Selenium vs Playwright with .NET: a hands-on comparison",
    topic: "Hands-on Benchmarks",
    status: "Idea",
    estimatedReadTime: "9 min read (Planned)",
    summary:
      "An objective, hands-on comparison of traditional Selenium WebDriver vs Microsoft Playwright within the C#/.NET ecosystem, examining execution speed, auto-waiting, and architecture.",
    outline: [
      {
        sectionTitle: "I. Architectural Fundamentals",
        points: [
          "W3C WebDriver HTTP wire protocol vs WebSocket / CDP connection.",
          "Process lifecycle and browser context creation times.",
        ],
      },
      {
        sectionTitle: "II. Developer Ergonomics in C#",
        points: [
          "Playwright's built-in async/await idioms vs Selenium's synchronous roots.",
          "Auto-waiting mechanism comparison against explicit WebDriverWait.",
          "Tracing, video recording, and snapshot debugging workflows.",
        ],
      },
    ],
    keyTakeaways: [
      "Playwright offers superior built-in auto-waiting and modern async ergonomics.",
      "Selenium retains massive enterprise ecosystem stability, legacy grid compatibility, and proven track records.",
    ],
    targetAudience: "Engineering Architects and .NET Developers evaluating test stacks",
  },
  {
    id: "maintainable-automation-frameworks",
    number: "06",
    title: "Building maintainable automation frameworks with software design principles",
    topic: "Software Design",
    status: "Idea",
    estimatedReadTime: "8 min read (Planned)",
    summary:
      "Treating test code as first-class production software: applying SOLID principles, DRY, and clean architecture patterns to prevent framework decay.",
    outline: [
      {
        sectionTitle: "I. Test Code is Production Code",
        points: [
          "Why automation frameworks rot when treated as second-class codebases.",
          "Code review checklists specific to automation quality and maintainability.",
        ],
      },
      {
        sectionTitle: "II. Design Patterns for Automation",
        points: [
          "Beyond standard Page Object: Component Object Models and Screenplay patterns.",
          "Builder pattern for readable test data construction.",
        ],
      },
    ],
    keyTakeaways: [
      "Applying clean software engineering standards directly to test code reduces long-term maintenance costs.",
      "Modular component encapsulation keeps locator changes isolated to single files.",
    ],
    targetAudience: "Software Engineers, System Architects, and Quality Engineers",
  },
  {
    id: "evolution-qa-to-qe",
    number: "07",
    title: "The evolution from test automation to broader engineering solutions",
    topic: "Industry Perspective",
    status: "Idea",
    estimatedReadTime: "7 min read (Planned)",
    summary:
      "A reflective perspective on how the role of the automation engineer has expanded into systems architecture, internal tooling, and intelligent workflow acceleration.",
    outline: [
      {
        sectionTitle: "I. The Historical Shift",
        points: [
          "The transition from isolated test script authoring to platform engineering.",
          "Why automation scripts alone do not solve engineering bottlenecks.",
        ],
      },
      {
        sectionTitle: "II. The Solutions Architect Mindset",
        points: [
          "Identifying friction points across the developer feedback loop.",
          "Building internal developer platforms and no-code tools to democratize capabilities.",
          "Applying AI to remove repetitive friction while retaining human oversight.",
        ],
      },
    ],
    keyTakeaways: [
      "Modern engineering is about building systems that make reliable software easier to construct.",
      "The highest leverage engineers build tools that enable the entire organization to deliver with confidence.",
    ],
    targetAudience: "Engineering Leaders, Architects, and Senior Engineers",
  },
];
