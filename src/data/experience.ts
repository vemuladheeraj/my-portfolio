export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  period: string;
  location: string;
  isCurrent: boolean;
  highlightMetric?: string;
  summary: string;
  responsibilities: string[];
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
      "Leading automation architecture, enterprise test framework development, and innovative QA engineering initiatives across complex healthcare and financial platforms.",
    responsibilities: [
      "Architected and implemented scalable UI/API automation frameworks using C#, Selenium WebDriver, and NUnit, standardizing execution across distributed engineering squads.",
      "Achieved approximately 50% reduction in test script development time through modular framework architecture and reusable component libraries.",
      "Developed comprehensive automation strategies spanning UI, API, integration, and database validation layers.",
      "Designed and deployed no-code automation solutions enabling 20+ manual testers to independently author and execute automated test suites.",
      "Built automated background services to ingest client submissions and automatically generate actionable defects/enhancements in Rally and Jira.",
      "Implemented comprehensive API test automation suites utilizing Postman and C# HTTP client architectures.",
      "Integrated automated test execution workflows directly into Jira for real-time traceability and test cycle governance.",
      "Designed intuitive quality analytics dashboards delivering transparent visibility into test health and regression readiness.",
      "Spearheaded an AI-driven visual validation proof-of-concept for automated UI anomaly detection.",
      "Performed in-depth database validations and data integrity verification using SQL Server.",
      "Collaborated seamlessly across globally distributed multi-functional engineering teams in agile cadences.",
      "Built an innovative AI-powered test automation agent translating natural test requirements into executable automation.",
      "Developed a high-utility browser-based defect reporting extension capturing end-to-end diagnostic logs and network traces.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "NUnit",
      "Postman",
      "SQL Server",
      "Jira",
      "Rally",
      "Azure DevOps",
      "AI Automation Agents",
      "Browser Extensions",
    ],
    keyAchievements: [
      "Honored with Five Diamond Bravo Awards for automation tool development and process automation excellence.",
      "Empowered 20+ manual testers to participate directly in automated execution through custom no-code tooling.",
      "Reported ~50% acceleration in automation delivery timeline.",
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
      "Delivered robust test automation frameworks, robotic process automations, and backend verification for mission-critical banking and financial workflows.",
    responsibilities: [
      "Developed a generic, scalable automation framework engineered for high reusability across multiple organizational initiatives and financial products.",
      "Automated enterprise Change Request (CR) creation and submission workflows using UiPath, slashing total processing time from 2 business days to just 2 hours.",
      "Conducted rigorous backend transactional validations and data consistency checks leveraging complex SQL Server queries.",
      "Supported high-risk business-critical validation cycles and User Acceptance Testing (UAT) under stringent compliance requirements.",
      "Led regular defect triage discussions, collaborating with engineering leads, product managers, and business stakeholders to prioritize resolution.",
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
      "Engineered UiPath automation reducing Change Request processing duration by over 85% (from 2 days to 2 hours).",
      "Architected reusable framework components adopted across multiple project verticals.",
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
    summary:
      "Formative 5-year tenure building core automated testing suites, managing enterprise regression systems, and driving quality assurance for high-volume enterprise software.",
    responsibilities: [
      "Automated comprehensive test cases closely aligned with user stories and acceptance criteria across multi-sprint deliverables.",
      "Supported complex integration testing across interconnected system components and external services.",
      "Owned, upgraded, and maintained the enterprise QTrac regression suite ensuring continuous test reliability and zero regression leakage.",
      "Conducted rigorous smoke, functional, system, and regression testing across successive production releases.",
      "Supported User Acceptance Testing (UAT) teams and actively participated in cross-discipline defect triage meetings.",
    ],
    technologies: [
      "C#",
      "Selenium WebDriver",
      "QTrac",
      "Regression Architecture",
      "Integration Testing",
      "Defect Management",
    ],
    keyAchievements: [
      "Awarded Accenture Productivity Award in recognition of outstanding automation solution development.",
      "Maintained high stability and zero critical defect escape for the QTrac regression suite across 5 consecutive years.",
    ],
  },
];
