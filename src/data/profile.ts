export interface ProfileData {
  name: string;
  title: string;
  fullTitle?: string;
  experienceYears: number;
  location: string;
  education: {
    degree: string;
    institution: string;
    year: string;
    note: string;
    verified: boolean;
  };
  headline: string;
  supportingStatement: string;
  eyebrow: string;
  supportingParagraph: string;
  experienceBadge: string;
  philosophy: string;
  biography: string;
  professionalSummary: string;
  contact: {
    email: string;
    phone: string;
    linkedIn: string;
    githubPlaceholder: string;
    resumeUrl: string;
  };
}

export const PROFILE_DATA: ProfileData = {
  name: "Dheeraj Vemula",
  title: "QA Automation Architect | SDET",
  fullTitle: "QA Automation Architect | Lead SDET | Test Automation Strategy | Quality Engineering",
  experienceYears: 12,
  location: "Hyderabad, India",
  education: {
    degree: "Bachelor of Science (BSc)",
    institution: "Avanthi Degree & PG College, Osmania University, Hyderabad",
    year: "2014",
    note: "Avanthi Degree & PG College, Osmania University, Hyderabad · Graduated: 2014",
    verified: true,
  },
  headline: "ENGINEERING QUALITY. BUILDING CONFIDENCE.",
  supportingStatement:
    "I architect scalable automation solutions, engineer intelligent testing capabilities, and turn complex quality challenges into practical engineering solutions.",
  eyebrow: "QUALITY ENGINEERING · AUTOMATION · ARCHITECTURE",
  supportingParagraph:
    "I design scalable automation solutions, build intelligent testing capabilities, and engineer quality into software.",
  experienceBadge: "12+ YEARS IN QUALITY ENGINEERING",
  philosophy:
    "Quality engineering should go beyond finding defects. It should make building reliable software easier.",
  professionalSummary:
    "QA Automation Architect / Lead SDET with 12 years of experience designing, implementing, and scaling enterprise test automation frameworks and quality engineering solutions across UI, API, database, and integrated business processes. Experienced in developing test automation strategies, reusable automation platforms, CI/CD integrations, no-code solutions, and AI-assisted test engineering capabilities using C#, Java, Selenium, NUnit, and API automation tools. Proven track record of reducing manual testing effort by 40–50%, improving test coverage, accelerating release cycles, and enabling teams to scale automation through reusable and self-service solutions. Built AI-powered agents that translate test requirements into executable UI automation by navigating applications, identifying UI elements and reliable locators, and generating automation code. Developed browser-based defect capture and reporting automation that packages user actions, reproduction details, network activity, error information, and application logs into structured Jira defects. Experienced in collaborating with cross-functional and globally distributed teams, driving quality engineering practices, and applying AI to reduce repetitive engineering work, improve automation coverage, accelerate defect reporting, and make test engineering more scalable.",
  biography:
    "I'm Dheeraj Vemula, a QA Automation Architect and Lead SDET with 12 years of experience in software quality engineering, test automation, and automation architecture.\n\nMy professional journey has involved designing scalable automation frameworks, developing reusable engineering solutions, and driving automation initiatives across enterprise applications.\n\nMy core expertise lies in C#, Selenium, NUnit, API automation, and quality engineering strategy. Over the years, I've also focused on simplifying repetitive testing activities through no-code automation and intelligent engineering solutions.\n\nMore recently, I've been exploring AI-driven test engineering, including building an AI-powered automation agent that translates test requirements into executable UI automation.\n\nI enjoy solving complex engineering problems, experimenting with emerging technologies, and building solutions that make software testing more efficient, reliable, and scalable.\n\nMy philosophy: Quality engineering should go beyond finding defects. It should make building reliable software easier.",
  contact: {
    email: "vemula.dheeraj@gmail.com",
    phone: "+91 7306497343",
    linkedIn: "https://linkedin.com/in/dheerajvemula/",
    githubPlaceholder: "https://github.com/vemuladheeraj",
    resumeUrl: "/Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf",
  },
};
