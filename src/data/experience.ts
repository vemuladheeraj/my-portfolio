export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  period: string;
  location: string;
  isCurrent: boolean;
  highlightMetric: string;
  summary: string;
  responsibilities: string[];
  selectedImpact: string[];
  technologies: string[];
  payrollNote?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "optum",
    company: "Optum",
    designation: "Advisory Services Consultant",
    period: "July 2021 – Present",
    location: "Hyderabad, India",
    isCurrent: true,
    highlightMetric: "5× Diamond Bravo Recognitions",
    summary:
      "Designing and scaling enterprise automation architecture, internal developer utilities, low-code enablement platforms, and applied AI-assisted workflows.",
    responsibilities: [
      "Design and enhance enterprise automation frameworks using C#, Selenium WebDriver, and NUnit, emphasizing reusability, maintainability, and execution efficiency.",
      "Contribute to automation strategy across UI, API, integration, and database layers.",
      "Develop internal tools and low-code solutions that simplify test creation and execution and broaden automation adoption.",
      "Explore and develop AI-assisted testing capabilities, including workflows for test scenario generation and automation script development.",
      "Build AI-assisted automation workflows that connect test requirements with browser navigation, UI discovery, locator identification, and code generation.",
      "Develop browser-based diagnostic and defect-reporting utilities that capture user actions, console information, and network activity for structured Jira reporting.",
      "Improve productivity through reusable components, tooling, and workflow optimization.",
    ],
    selectedImpact: [
      "Five Diamond Bravo recognitions for tool development and workflow automation.",
      "20+ manual testers enabled through internal low-code solutions.",
      "Approximately 40–50% productivity improvement in selected workflows.",
      "Approximately 50% reduction in test-script development time through reusable components.",
      "Zero critical production defect leakage for key enterprise modules.",
    ],
    technologies: [
      "C# / .NET",
      "Selenium WebDriver",
      "NUnit",
      "REST APIs",
      "SQL Server",
      "AI Automation Agents",
      "Browser Extensions",
      "Jira",
      "Rally",
    ],
  },
  {
    id: "wells-fargo",
    company: "Wells Fargo",
    designation: "Software Engineer, Senior Analyst",
    period: "September 2019 – July 2021",
    location: "Hyderabad, India",
    isCurrent: false,
    highlightMetric: "Change Requests: 2 Days to ~2 Hours",
    summary:
      "Engineered reusable automation frameworks and automated critical financial Change Request workflows.",
    responsibilities: [
      "Developed reusable automation frameworks for enterprise financial applications.",
      "Automated enterprise Change Request workflows using UiPath.",
      "Reduced reported Change Request turnaround from two days to approximately two hours.",
      "Performed database validation and supported UAT for financial systems.",
      "Developed reusable automation components for multiple enterprise initiatives.",
    ],
    selectedImpact: [
      "Slashing Change Request turnaround from 2 days to approximately 2 hours via automated workflows.",
      "Generic automation framework adopted across multiple financial business lines.",
      "End-to-end data integrity validation across high-volume SQL Server transactions.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "UiPath (RPA)",
      "SQL Server",
      "UAT Governance",
      "Jira",
    ],
  },
  {
    id: "accenture",
    company: "Accenture",
    designation: "Application Development Analyst",
    period: "August 2014 – August 2019",
    location: "Hyderabad, India",
    isCurrent: false,
    highlightMetric: "Accenture Productivity Award",
    payrollNote: "August 2014 – August 2017 under Nexwave payroll",
    summary:
      "Core 5-year foundation executing automated sprint testing, third-party integration verification, and sustaining the mission-critical QTrac regression suite for the Schlumberger project.",
    responsibilities: [
      "Worked on enterprise application testing and automation for the Schlumberger project.",
      "Developed and maintained automated regression coverage, including the QTrac regression suite.",
      "Supported sprint testing and third-party integration validation.",
      "Contributed automation solutions that reduced testing cycle time and received a Productivity Award.",
      "Supported regression stability across long-running enterprise releases.",
    ],
    selectedImpact: [
      "Honored with Accenture Productivity Award for reducing testing cycle time.",
      "Sustained stable regression execution across multi-year enterprise releases.",
      "Validated end-to-end data synchronization with third-party software suites.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "QTrac",
      "Regression Engineering",
      "Integration Validation",
      "SQL",
    ],
  },
];
