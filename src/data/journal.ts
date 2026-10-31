export interface JournalArticleIdea {
  id: string;
  number: string;
  title: string;
  topic: string;
  status: "Draft Article Idea" | "Outline in Progress" | "Concept Note";
  readTimeEstimate: string;
  abstract: string;
  outline: {
    sectionTitle: string;
    points: string[];
  }[];
  keyTakeaways: string[];
  targetAudience: string;
}

export const JOURNAL_IDEAS: JournalArticleIdea[] = [
  {
    id: "scalable-selenium-csharp",
    number: "01",
    title: "Designing Scalable Selenium Automation Frameworks with C#",
    topic: "Architecture & .NET",
    status: "Draft Article Idea",
    readTimeEstimate: "8 min read (Planned)",
    abstract:
      "A deep architectural exploration of how to structure C# Selenium frameworks for enterprise-grade scalability, decoupling test fixtures from underlying WebDriver instances and establishing robust dependency injection patterns.",
    outline: [
      {
        sectionTitle: "I. The Anatomy of Enterprise Test Suites",
        points: [
          "Pitfalls of monolithic test runner classes.",
          "Thread safety and ParallelScope considerations in NUnit.",
          "Separation of concerns between Page Objects, Fluent Actions, and Assertions.",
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
    targetAudience: "SDETs, Test Automation Architects, and .NET Quality Engineers",
  },
  {
    id: "engineering-reliable-ui-automation",
    number: "02",
    title: "Engineering Reliable UI Automation",
    topic: "Engineering Discipline",
    status: "Draft Article Idea",
    readTimeEstimate: "7 min read (Planned)",
    abstract:
      "Why UI tests fail unpredictably, and how disciplined engineering principles—deterministic state setup, locator durability, and synchronization guards—eliminate flakiness.",
    outline: [
      {
        sectionTitle: "I. Root Causes of UI Test Instability",
        points: [
          "Asynchronous state transitions in modern reactive SPAs.",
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
    targetAudience: "Quality Engineers and Frontend Automation Developers",
  },
  {
    id: "test-requirements-to-ai-automation",
    number: "03",
    title: "From Test Requirements to AI-Generated Automation",
    topic: "AI in Testing",
    status: "Draft Article Idea",
    readTimeEstimate: "10 min read (Planned)",
    abstract:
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
    targetAudience: "Automation Architects, QA Directors, and AI Tooling Researchers",
  },
  {
    id: "intelligent-defect-reporting",
    number: "04",
    title: "Intelligent Defect Reporting and Browser Diagnostics",
    topic: "Tooling & Diagnostics",
    status: "Draft Article Idea",
    readTimeEstimate: "6 min read (Planned)",
    abstract:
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
    targetAudience: "QA Leads, Engineering Managers, and Frontend Developers",
  },
  {
    id: "selenium-vs-playwright-dotnet",
    number: "05",
    title: "Selenium vs Playwright with .NET",
    topic: "Hands-on Benchmarks",
    status: "Draft Article Idea",
    readTimeEstimate: "9 min read (Planned)",
    abstract:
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
      {
        sectionTitle: "III. Migration Considerations",
        points: [
          "When it makes sense to migrate legacy enterprise suites.",
          "Coexistence strategies within enterprise test infrastructures.",
        ],
      },
    ],
    keyTakeaways: [
      "Playwright offers superior built-in auto-waiting and modern async ergonomics.",
      "Selenium retains massive enterprise ecosystem stability, legacy grid compatibility, and proven track records.",
      "Architecture selection must be dictated by project maturity, team skill sets, and infrastructure constraints.",
    ],
    targetAudience: "SDETs, .NET Architects, and Engineering Leadership evaluating test stacks",
  },
  {
    id: "maintainable-automation-frameworks",
    number: "06",
    title: "Building Maintainable Automation Frameworks",
    topic: "Software Design",
    status: "Draft Article Idea",
    readTimeEstimate: "8 min read (Planned)",
    abstract:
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
        sectionTitle: "II. Design Patterns for SDETs",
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
    targetAudience: "All Quality Engineers, Automation Developers, and Engineering Leads",
  },
  {
    id: "evolution-qa-to-qe",
    number: "07",
    title: "The Evolution from Test Automation to Quality Engineering",
    topic: "Industry Perspective",
    status: "Draft Article Idea",
    readTimeEstimate: "7 min read (Planned)",
    abstract:
      "A reflective perspective on how the role of the tester has transformed over the past decade—from manual verification to automated checks, and now to holistic quality engineering strategy.",
    outline: [
      {
        sectionTitle: "I. The Historical Shift",
        points: [
          "The transition from end-of-cycle manual QA to continuous automated regression.",
          "Why automation scripts alone do not guarantee software quality.",
        ],
      },
      {
        sectionTitle: "II. The Modern Quality Engineer",
        points: [
          "Partnering with architects early in system design (Shift-Left).",
          "Building internal developer platforms and no-code tools to democratize testing.",
          "Harnessing AI to augment human exploratory insight.",
        ],
      },
    ],
    keyTakeaways: [
      "Quality Engineering is about building systems that make reliable software easier to construct.",
      "The highest leverage SDETs build tools that enable the entire organization to deliver with confidence.",
    ],
    targetAudience: "Software Engineers, Product Managers, and Quality Leadership",
  },
];
