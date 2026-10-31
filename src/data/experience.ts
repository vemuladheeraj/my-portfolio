export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  period: string;
  location: string;
  isCurrent: boolean;
  highlightMetric?: string;
  summary: string;
  payrollNote?: string;
  responsibilities: string[];
  aiInitiatives?: string[];
  technologies: string[];
  keyAchievements: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "optum",
    company: "Optum Global Solutions",
    designation: "Advisory Services Consultant",
    period: "July 2021 – Present",
    location: "Hyderabad, India",
    isCurrent: true,
    highlightMetric: "~50% reduction in test script development time",
    summary:
      "Architecting enterprise UI/API test automation frameworks, driving comprehensive QA strategy across UI/API/Database, delivering no-code automation platforms, and spearheading AI-driven test engineering.",
    responsibilities: [
      "Architected and implemented scalable UI/API test automation frameworks using C#, Selenium, and NUnit, reducing test script development time by ~50% and improving framework maintainability.",
      "Developed and drove test automation strategies across UI, API, integration, and database layers to improve regression coverage and reduce manual testing effort.",
      "Designed and delivered no-code automation solutions, enabling 20+ manual testers to independently execute automated tests and reducing manual testing effort.",
      "Built an automation service to process client submissions from internal tools and automatically create defects/enhancements in Rally/Jira, eliminating manual logging and accelerating the defect lifecycle.",
      "Implemented API automation suites using Postman and C#, strengthening regression coverage and reducing production risks.",
      "Integrated UI and integration test execution with Jira, providing stakeholders with real-time quality visibility.",
      "Designed quality dashboards to track test execution status, defect trends, and release readiness, supporting data-driven quality decisions.",
      "Led a POC on AI-driven visual validation, capturing UI screenshots through Selenium and detecting layout discrepancies using image comparison, reducing manual UI validation effort.",
      "Performed SQL Server database validations to support SIT, integration, and regression testing.",
      "Collaborated with developers, product owners, business stakeholders, and distributed teams to embed quality early in the software delivery lifecycle.",
      "Ensured zero critical defect leakage in production for key modules.",
    ],
    aiInitiatives: [
      "Built an AI-powered test automation agent that converts test requirements and test-case templates into executable UI automation by navigating applications, performing required actions, identifying UI elements and reliable locators, and generating automation code reducing repetitive locator discovery and test-script authoring.",
      "Developed a browser-based defect reporting extension that captures reproduction steps, user actions, error details, network activity, browser/application logs, and diagnostic information, and automatically creates structured defects in Jira, streamlining defect reporting and troubleshooting.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "NUnit",
      "Postman",
      "SQL Server",
      "Jira",
      "Rally",
      "AI Agents",
      "Visual Validation",
      "Browser Extensions",
    ],
    keyAchievements: [
      "Received 5× Diamond Bravo Awards for automation tool development and process automation, improving productivity by 40–50%.",
      "Enabled 20+ manual testers to independently execute automated tests through custom no-code solutions.",
      "Zero critical defect leakage in production for key enterprise healthcare modules.",
    ],
  },
  {
    id: "wells-fargo",
    company: "Wells Fargo",
    designation: "Software Engineer Sr Analyst",
    period: "September 2019 – July 2021",
    location: "Hyderabad, India",
    isCurrent: false,
    highlightMetric: "Change Request turnaround: 2 days to 2 hours",
    summary:
      "Developed generic scalable automation frameworks, automated enterprise change requests using UiPath, and conducted rigorous database and UAT validation for financial systems.",
    responsibilities: [
      "Developed a generic, scalable automation framework reused across multiple organizational initiatives and financial workflows.",
      "Automated Change Request (CR) creation using UiPath, reducing processing time from 2 days to 2 hours.",
      "Executed manual testing for high-risk business components and partnered with business users during UAT.",
      "Conducted backend validations using SQL Server, ensuring end-to-end data integrity.",
      "Led defect triage discussions, coordinating with QA, development, and business stakeholders to drive faster resolution.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "UiPath (RPA)",
      "SQL Server",
      "UAT Governance",
      "Defect Triage",
      "Jira",
    ],
    keyAchievements: [
      "Automated Change Request creation using UiPath, slashing turnaround time from 2 days to 2 hours.",
      "Generic automation framework adopted across multiple initiatives for long-term reusability.",
    ],
  },
  {
    id: "accenture",
    company: "Accenture",
    designation: "Application Development Analyst",
    period: "August 2014 – August 2019",
    location: "Hyderabad, India",
    isCurrent: false,
    highlightMetric: "5-Year Core Quality Foundation",
    payrollNote: "Worked under Nexwave payroll from Aug 2014 – Aug 2017",
    summary:
      "Core 5-year foundation executing automated sprint testing, third-party integration verification, and sustaining the mission-critical QTrac regression suite.",
    responsibilities: [
      "Automated test cases aligned with user stories, increasing sprint-level test coverage.",
      "Collaborated with cross-functional teams on test reviews, defect triage, and UAT support.",
      "Executed integration testing with third-party applications to ensure stable releases.",
      "Performed smoke, functional, system, and regression testing for critical business modules.",
      "Owned and maintained the QTrac regression suite, reducing escaped defects and improving release stability.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "QTrac",
      "Regression Testing",
      "Integration Testing",
      "SQL",
    ],
    keyAchievements: [
      "Accenture (Schlumberger Project): Awarded Productivity Award for implementing automation solutions that significantly reduced testing cycle time.",
      "Maintained zero regression leakage on the QTrac enterprise suite across 5 consecutive years.",
    ],
  },
];
