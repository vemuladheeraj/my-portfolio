export interface ProfileData {
  name: string;
  title: string;
  supportingDescriptor: string;
  positioningStatement: string;
  experienceYears: number;
  location: string;
  eyebrow: string;
  heroHeadline: string;
  heroSupporting: string;
  experienceBadge: string;
  philosophy: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  focusAreas: string[];
  contact: {
    email: string;
    linkedIn: string;
    portfolioUrl: string;
    githubUrl?: string;
    resumeUrl: string;
  };
  brandLine: string;
}

export const PROFILE_DATA: ProfileData = {
  name: "Dheeraj Vemula",
  title: "Engineering Solutions Architect",
  supportingDescriptor: "AI · Intelligent Systems · Developer Tools",
  positioningStatement:
    "I design and build engineering solutions, intelligent tools, and automation systems that simplify complex workflows and help teams work smarter.",
  experienceYears: 12,
  location: "Hyderabad, India",
  eyebrow: "ENGINEERING · AI · SYSTEMS · TOOLS",
  heroHeadline: "I BUILD TOOLS THAT MOVE ENGINEERING FORWARD.",
  heroSupporting:
    "I design engineering solutions, intelligent tools, and automation systems that simplify complex workflows and help teams build and deliver software with greater confidence.",
  experienceBadge: "12+ YEARS ENTERPRISE ENGINEERING",
  philosophy:
    "Good engineering doesn't just complete a task. It makes the next task easier, faster, and more reliable.",
  aboutTitle: "Beyond a job title. Focused on solving engineering problems.",
  aboutParagraphs: [
    "I'm Dheeraj Vemula, an engineer with 12+ years of experience across enterprise software, test automation, and quality engineering.",
    "My work has increasingly moved beyond writing and maintaining test scripts. I enjoy identifying repetitive, fragile, or time-consuming engineering workflows and building tools and systems that make them simpler.",
    "Across enterprise teams, I've contributed to scalable automation frameworks, low-code testing solutions, browser-based diagnostic tools, workflow integrations, and AI-assisted testing capabilities.",
    "I'm particularly interested in the intersection of software engineering, applied AI, intelligent automation, and developer productivity: using technology not only to automate existing steps, but to rethink how engineering work gets done.",
  ],
  focusAreas: [
    "AI-enabled tools & developer productivity",
    "Enterprise engineering systems & frameworks",
    "Workflow automation & browser diagnostics",
  ],
  contact: {
    email: "vemula.dheeraj@gmail.com",
    linkedIn: "https://www.linkedin.com/in/dheerajvemula/",
    portfolioUrl: "https://vemuladheeraj.netlify.app/",
    githubUrl: "https://github.com/vemuladheeraj",
    resumeUrl: "/Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf",
  },
  brandLine: "Build tools. Connect systems. Make engineering better.",
};
