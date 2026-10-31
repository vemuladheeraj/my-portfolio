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
    metric: "5x",
    metricLabel: "Diamond Bravo Honors",
    award: "Five Diamond Bravo Awards",
    organization: "Optum Global Solutions",
    summary:
      "Awarded five individual Diamond Bravo recognitions for exceptional automation tool development, process automation, and high-impact quality engineering solutions.",
    context:
      "Recognized by leadership for engineering no-code automation systems, AI-driven initiatives, and framework components that accelerated delivery across multi-squad programs.",
  },
  {
    id: "productivity-improvement",
    metric: "40–50%",
    metricLabel: "Productivity Acceleration",
    award: "Reported Velocity Gain",
    organization: "Enterprise Programs",
    summary:
      "Reported 40% to 50% productivity improvement in test script development, execution cycle times, and automated defect processing through reusable engineering.",
    context:
      "Driven by modular framework architecture, standardized component libraries, and automated submission-to-defect bridges in Rally and Jira.",
  },
  {
    id: "accenture-productivity",
    metric: "Award",
    metricLabel: "Organizational Honor",
    award: "Productivity Award",
    organization: "Accenture",
    summary:
      "Honored with the Accenture Productivity Award in recognition of outstanding automation solutions and regression stability.",
    context:
      "Awarded for designing high-reliability test automation suites and sustaining the QTrac regression infrastructure across mission-critical enterprise deliverables.",
  },
];
