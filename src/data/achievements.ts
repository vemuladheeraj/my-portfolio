export interface AchievementItem {
  id: string;
  metric: string;
  metricLabel: string;
  award: string;
  organization: string;
  summary: string;
  context: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "diamond-bravo",
    metric: "5×",
    metricLabel: "Diamond Bravo Honors",
    award: "5× Diamond Bravo Recognitions",
    organization: "Optum",
    summary:
      "Recognized for contributions to automation tool development, process automation, and quality engineering improvements.",
    context:
      "Awarded across engagements for engineering internal low-code solutions, AI-assisted tools, and framework enhancements that streamlined delivery.",
  },
  {
    id: "productivity-improvement",
    metric: "40–50%",
    metricLabel: "Reported Velocity Gain",
    award: "Reported Productivity Improvement",
    organization: "Enterprise Programs",
    summary:
      "Reported improvement across selected automation and process workflows through reusable frameworks, internal tools, and workflow automation.",
    context:
      "Achieved through reusable architecture components, automated Change Request workflows, and self-service execution tooling.",
  },
  {
    id: "accenture-productivity",
    metric: "Award",
    metricLabel: "Engineering Honor",
    award: "Productivity Award",
    organization: "Accenture",
    summary:
      "Recognition for automation contributions that reduced testing cycle time and supported regression stability.",
    context:
      "Recognized for developing high-reliability automation suites and sustaining the QTrac enterprise regression infrastructure for the Schlumberger project.",
  },
];
