export interface ProfileData {
  name: string;
  title: string;
  experienceYears: number;
  location: string;
  education: {
    degree: string;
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
  contact: {
    email: string;
    linkedIn: string;
    githubPlaceholder: string;
    resumeUrl: string;
  };
}

export const PROFILE_DATA: ProfileData = {
  name: "Dheeraj Vemula",
  title: "QA Automation Architect | SDET",
  experienceYears: 12,
  location: "Hyderabad, India",
  education: {
    degree: "MCA (Master of Computer Applications)",
    note: "Institution and graduation year verification pending",
    verified: false,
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
  biography:
    "I'm Dheeraj Vemula, a QA Automation Architect and SDET with 12 years of experience in software quality engineering, test automation and automation architecture.\n\nMy professional journey has involved designing scalable automation frameworks, developing reusable engineering solutions and driving automation initiatives across enterprise applications.\n\nMy core expertise lies in C#, Selenium, NUnit, API automation and quality engineering strategy. Over the years, I've also focused on simplifying repetitive testing activities through no-code automation and intelligent engineering solutions.\n\nMore recently, I've been exploring AI-driven test engineering, including building an AI-powered automation agent that translates test requirements into executable UI automation.\n\nI enjoy solving complex engineering problems, experimenting with emerging technologies and building solutions that make software testing more efficient, reliable and scalable.\n\nMy philosophy: Quality engineering should go beyond finding defects. It should make building reliable software easier.",
  contact: {
    email: "vemula.dheeraj@gmail.com",
    linkedIn: "https://linkedin.com/in/dheerajvemula/",
    githubPlaceholder: "https://github.com/dheerajvemula-dev", // Configurable placeholder
    resumeUrl: "/Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf",
  },
};
