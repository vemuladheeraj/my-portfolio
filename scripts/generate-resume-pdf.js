import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Dheeraj Vemula - Resume</title>
  <style>
    @page {
      size: A4;
      margin: 14mm 16mm 14mm 16mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #18181B;
      background: #FFFFFF;
      font-size: 9.5pt;
      line-height: 1.38;
      -webkit-font-smoothing: antialiased;
    }
    .header {
      border-bottom: 2px solid #18181B;
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    .name {
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: #09090B;
      text-transform: uppercase;
    }
    .title {
      font-size: 10.5pt;
      font-weight: 700;
      color: #27272A;
      margin-top: 2px;
    }
    .contact-row {
      font-size: 8.5pt;
      color: #52525B;
      margin-top: 5px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .contact-row a {
      color: #18181B;
      text-decoration: none;
      font-weight: 500;
    }
    .section {
      margin-bottom: 12px;
    }
    .section-title {
      font-size: 9pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #09090B;
      border-bottom: 1px solid #E4E4E7;
      padding-bottom: 2px;
      margin-bottom: 6px;
    }
    .summary-text {
      text-align: justify;
      color: #27272A;
      font-size: 9pt;
      line-height: 1.35;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 16px;
      row-gap: 4px;
      font-size: 8.5pt;
    }
    .skill-item {
      color: #27272A;
      line-height: 1.3;
    }
    .skill-item strong {
      color: #09090B;
      font-weight: 700;
    }
    .job {
      margin-bottom: 10px;
      page-break-inside: avoid;
    }
    .job-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }
    .company {
      font-weight: 800;
      font-size: 10pt;
      color: #09090B;
    }
    .role {
      font-weight: 600;
      font-size: 9pt;
      color: #3F3F46;
    }
    .period {
      font-size: 8.5pt;
      font-weight: 600;
      color: #71717A;
    }
    .payroll-note {
      font-size: 8pt;
      font-style: italic;
      color: #71717A;
      margin-bottom: 3px;
    }
    ul.bullets {
      list-style-type: square;
      padding-left: 14px;
      margin-top: 3px;
    }
    ul.bullets li {
      font-size: 8.5pt;
      color: #27272A;
      margin-bottom: 3px;
      line-height: 1.32;
    }
    .sub-heading {
      font-size: 8.5pt;
      font-weight: 700;
      color: #09090B;
      margin-top: 5px;
      margin-bottom: 2px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .edu-item, .achieve-item {
      font-size: 8.5pt;
      margin-bottom: 4px;
      color: #27272A;
      line-height: 1.32;
    }
    .edu-item strong, .achieve-item strong {
      color: #09090B;
    }
  </style>
</head>
<body>

  <div class="header">
    <div class="name">Dheeraj Vemula</div>
    <div class="title">QA Automation Architect | Lead SDET | Test Automation Strategy | Quality Engineering</div>
    <div class="contact-row">
      <span>Hyderabad, India</span>
      <span>•</span>
      <span>+91 7306497343</span>
      <span>•</span>
      <span>vemula.dheeraj@gmail.com</span>
      <span>•</span>
      <span>linkedin.com/in/dheerajvemula/</span>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Professional Summary</div>
    <p class="summary-text">
      QA Automation Architect / Lead SDET with 12 years of experience designing, implementing, and scaling enterprise test automation frameworks and quality engineering solutions across UI, API, database, and integrated business processes. Experienced in developing test automation strategies, reusable automation platforms, CI/CD integrations, no-code solutions, and AI-assisted test engineering capabilities using C#, Java, Selenium, NUnit, and API automation tools. Proven track record of reducing manual testing effort by 40–50%, improving test coverage, accelerating release cycles, and enabling teams to scale automation through reusable and self-service solutions. Built AI-powered agents that translate test requirements into executable UI automation by navigating applications, identifying UI elements and reliable locators, and generating automation code. Developed browser-based defect capture and reporting automation that packages user actions, reproduction details, network activity, error information, and application logs into structured Jira defects. Experienced in collaborating with cross-functional and globally distributed teams, driving quality engineering practices, and applying AI to reduce repetitive engineering work, improve automation coverage, accelerate defect reporting, and make test engineering more scalable.
    </p>
  </div>

  <div class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-grid">
      <div class="skill-item"><strong>Automation Architecture & Strategy:</strong> Test Automation Architecture, Test Automation Strategy, Framework Design, QA Strategy, UI/API/Database Automation, End-to-End Business Process Automation, Reusable & Scalable Frameworks, Automation Governance</div>
      <div class="skill-item"><strong>Programming Languages:</strong> C#, Java</div>
      <div class="skill-item"><strong>UI Automation:</strong> Selenium WebDriver, Selenium Grid</div>
      <div class="skill-item"><strong>API Testing:</strong> Postman, SOAP UI, C# API Automation, Rest-Assured</div>
      <div class="skill-item"><strong>Test Frameworks:</strong> NUnit, MSTest</div>
      <div class="skill-item"><strong>Database & SQL:</strong> SQL Server, SQL</div>
      <div class="skill-item"><strong>CI/CD & DevOps:</strong> Azure DevOps, Jenkins, GitHub, TFS, CI/CD Pipeline Integration</div>
      <div class="skill-item"><strong>Test Management & ALM:</strong> Jira, Rally</div>
      <div class="skill-item"><strong>Automation & Process Improvement:</strong> UiPath, No-Code Automation, Business Process Automation</div>
      <div class="skill-item"><strong>AI & Test Engineering:</strong> AI Agents, AI-Assisted Test Automation, Requirement-to-Test Automation, Intelligent Locator Discovery, AI-Assisted QA Utilities, AI-Driven Visual Validation, Image Comparison</div>
      <div class="skill-item" style="grid-column: span 2;"><strong>Testing & Methodologies:</strong> Functional, Regression, Integration, SIT, UAT, Agile, Scrum, Shift-Left Testing, Continuous Testing</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Professional Experience</div>

    <div class="job">
      <div class="job-header">
        <div>
          <span class="company">Optum Global Solutions</span>
          <span class="role">| Advisory Services Consultant</span>
        </div>
        <div class="period">July 2021 – Present</div>
      </div>
      <ul class="bullets">
        <li>Architected and implemented scalable UI/API test automation frameworks using C#, Selenium, and NUnit, reducing test script development time by ~50% and improving framework maintainability.</li>
        <li>Developed and drove test automation strategies across UI, API, integration, and database layers to improve regression coverage and reduce manual testing effort.</li>
        <li>Designed and delivered no-code automation solutions, enabling 20+ manual testers to independently execute automated tests and reducing manual testing effort.</li>
        <li>Built an automation service to process client submissions from internal tools and automatically create defects/enhancements in Rally/Jira, eliminating manual logging and accelerating the defect lifecycle.</li>
        <li>Implemented API automation suites using Postman and C#, strengthening regression coverage and reducing production risks.</li>
        <li>Integrated UI and integration test execution with Jira, providing stakeholders with real-time quality visibility.</li>
        <li>Designed quality dashboards to track test execution status, defect trends, and release readiness, supporting data-driven quality decisions.</li>
        <li>Led a POC on AI-driven visual validation, capturing UI screenshots through Selenium and detecting layout discrepancies using image comparison, reducing manual UI validation effort.</li>
        <li>Performed SQL Server database validations to support SIT, integration, and regression testing.</li>
        <li>Collaborated with developers, product owners, business stakeholders, and distributed teams to embed quality early in the software delivery lifecycle.</li>
        <li>Ensured zero critical defect leakage in production for key modules.</li>
      </ul>
      <div class="sub-heading">AI Driven Test Engineering:</div>
      <ul class="bullets">
        <li>Built an AI-powered test automation agent that converts test requirements and test-case templates into executable UI automation by navigating applications, performing required actions, identifying UI elements and reliable locators, and generating automation code reducing repetitive locator discovery and test-script authoring.</li>
        <li>Developed a browser-based defect reporting extension that captures reproduction steps, user actions, error details, network activity, browser/application logs, and diagnostic information, and automatically creates structured defects in Jira, streamlining defect reporting and troubleshooting.</li>
      </ul>
    </div>

    <div class="job">
      <div class="job-header">
        <div>
          <span class="company">Wells Fargo</span>
          <span class="role">| Software Engineer Sr Analyst</span>
        </div>
        <div class="period">September 2019 – July 2021</div>
      </div>
      <ul class="bullets">
        <li>Developed a generic, scalable automation framework reused across multiple initiatives.</li>
        <li>Automated Change Request (CR) creation using UiPath, reducing processing time from 2 days to 2 hours.</li>
        <li>Executed manual testing for high-risk business components and partnered with business users during UAT.</li>
        <li>Conducted backend validations using SQL Server, ensuring end-to-end data integrity.</li>
        <li>Led defect triage discussions, coordinating with QA, development, and business stakeholders to drive faster resolution.</li>
      </ul>
    </div>

    <div class="job">
      <div class="job-header">
        <div>
          <span class="company">Accenture</span>
          <span class="role">| Application Development Analyst</span>
        </div>
        <div class="period">August 2014 – August 2019</div>
      </div>
      <div class="payroll-note">Worked under Nexwave payroll from Aug 2014 – Aug 2017</div>
      <ul class="bullets">
        <li>Automated test cases aligned with user stories, increasing sprint-level test coverage.</li>
        <li>Collaborated with cross-functional teams on test reviews, defect triage, and UAT support.</li>
        <li>Executed integration testing with third-party applications to ensure stable releases.</li>
        <li>Performed smoke, functional, system, and regression testing for critical business modules.</li>
        <li>Owned and maintained the QTrac regression suite, reducing escaped defects and improving release stability.</li>
      </ul>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Education</div>
    <div class="edu-item">
      <strong>Bachelor of Science (BSc)</strong> — Avanthi Degree & PG College, Osmania University, Hyderabad · <em>Graduated: 2014</em>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Key Achievements</div>
    <div class="achieve-item">
      <strong>Optum:</strong> Received 5× Diamond Bravo Awards for automation tool development and process automation, improving productivity by 40–50%.
    </div>
    <div class="achieve-item">
      <strong>Accenture (Schlumberger Project):</strong> Awarded Productivity Award for implementing automation solutions that significantly reduced testing cycle time.
    </div>
  </div>

</body>
</html>
`;

async function generatePdf() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(resumeHtml, { waitUntil: 'networkidle' });

  const outputPath = path.resolve('public', 'Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf');
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '12mm',
      bottom: '12mm',
      left: '14mm',
      right: '14mm',
    },
  });

  await browser.close();
  console.log(`Generated official resume PDF at ${outputPath} (size: ${fs.statSync(outputPath).size} bytes)`);
}

generatePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
