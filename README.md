# Dheeraj Vemula — QA Automation Architect | SDET Portfolio

> **"Engineering Quality. Building Confidence."**  
> A premium personal portfolio website and digital engineering studio experience designed for **Dheeraj Vemula**, QA Automation Architect & SDET with 12+ years of enterprise experience.

---

## ✦ Design System & Visual Direction

- **Aesthetic**: Premium Graphite + Electric Lime Digital Engineering Studio.
- **Palette**:
  - Background: `#17191D`
  - Surface: `#202329`
  - Elevated Surface: `#262A32`
  - Accent / Electric Lime: `#A3E635`
  - Subtle Borders: `#383C43`
  - Primary Typography: `#F4F4F5`
  - Secondary Typography: `#A1A1AA`
- **Typography**: Space Grotesk, Inter, and JetBrains Mono.
- **Motion**: Lenis smooth scrolling synchronized directly with GSAP ScrollTrigger ticker; reduced motion media queries fully respected.

---

## ✦ Core Sections & Architecture

1. **Navigation**: Sticky graphite bar, smooth anchor navigation, active section indicators, responsive mobile drawer, and top scroll progress bar.
2. **Hero**: Editorial split hero with staggered line-by-line GSAP reveals, live location telemetry, primary CTA (*Explore My Work*), secondary CTA (*Download Resume*), and architectural portrait component.
3. **About — "Beyond Automation. Engineering Quality."**: Biography, core engineering tenets, and verified dossier (12 years tenure, MCA education note, engineering philosophy).
4. **Expertise — "Engineering Capabilities"**: Interactive capability clusters across four major domains (Automation Architecture, AI-Driven Test Engineering, Quality Engineering Strategy, and Engineering Experiments) with zero percentage bars.
5. **Professional Experience**: Vertical career timeline with expandable technical deliverables for:
   - **Optum Global Solutions** (Advisory Services Consultant, July 2021 – Present)
   - **Wells Fargo** (Software Engineer Sr Analyst, Sept 2019 – July 2021)
   - **Accenture** (Application Development Analyst, Aug 2014 – Aug 2019)
6. **Featured Case Studies**:
   - **Case Study 01**: AI-Powered Test Automation Agent (*Req → AI Interpretation → App Navigation → Element Discovery → Locator → Code Generation*)
   - **Case Study 02**: Intelligent Defect Reporting Platform (*User Action → Browser Capture → Diagnostics → Structuring → Jira*)
   - **Case Study 03**: Enterprise Automation Framework (*Multi-tier Architecture Diagram: Specification, Framework Core, Reusable Modules, Execution Engine, Reporting*)
7. **Engineering Lab — "Curiosity Builds Better Engineers"**: Dedicated personal R&D testbeds (Playwright with C# Exploration, AI-Assisted Test Scenario Generator, CDP Diagnostics Testbed, QA Velocity Scripts).
8. **Demonstrated Impact**: Resume-backed recognitions (5x Diamond Bravo Awards at Optum, Accenture Productivity Award, 40–50% productivity acceleration).
9. **Technical Journal**: 7 clearly marked draft article syllabi and architecture notes with filterable topics and full-screen modal reader.
10. **Beyond Engineering — "When I'm not engineering, I'm on the field."**: Dedicated personal sports dimension highlighting competitive leather-ball cricket, **Eleven Chargers** team captaincy, wicketkeeping anticipation, batting composure, an editorial match gallery, and cognitive parallels between pitch dynamics and quality engineering.
11. **Direct Communication**: Contact form with mailto generation, 1-click email copy, verified LinkedIn link, resume download, and public privacy policies.

---

## ✦ Tech Stack

- **Frontend**: React 19, TypeScript
- **Bundler & Tooling**: Vite, PostCSS, Autoprefixer, Tailwind CSS v3
- **Motion & Scroll**: GSAP, GSAP ScrollTrigger, Lenis
- **Icons**: Lucide React + custom SVG brand icons
- **Automated QA**: Playwright Test (Chromium)
- **Deployment**: Netlify ready (`netlify.toml` pre-configured)

---

## ✦ Directory Structure

```text
my-portfolio/
├── netlify.toml               # Netlify build and routing configuration
├── playwright.config.ts       # Playwright E2E browser test configuration
├── index.html                 # Semantic HTML with SEO, OpenGraph & JSON-LD
├── public/
│   ├── favicon.svg            # Custom DV monogram vector favicon
│   ├── robots.txt             # Search crawler directives
│   ├── sitemap.xml            # Search index sitemap
│   └── Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf  # Valid resume PDF
├── src/
│   ├── animations/            # GSAP plugins & ticker configuration
│   ├── assets/                # Icons & visual media
│   ├── components/            # Reusable UI (Navbar, Footer, Modals, Diagrams)
│   ├── data/                  # Structured data models (profile, expertise, timeline, cricket, etc.)
│   ├── hooks/                 # Custom React hooks (useSmoothScroll, useActiveSection)
│   ├── sections/              # Page sections (Hero, About, Expertise, Work, Cricket, etc.)
│   ├── styles/                # globals.css with design tokens & Lenis styles
│   ├── App.tsx                # Master composition root
│   └── main.tsx               # React DOM entry point
└── tests/
    └── portfolio.spec.ts      # Full browser test suite (10 automated tests)
```

---

## ✦ Getting Started

### 1. Prerequisites
Ensure **Node.js** (v18+) is installed.

### 2. Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
Create an optimized production bundle:
```bash
npm run build
```
Preview the built website locally:
```bash
npm run preview
```
Open [http://localhost:4173](http://localhost:4173).

---

## ✦ Automated Quality Assurance (Playwright)

Run the full end-to-end browser test suite:
```bash
npx playwright test
```
Or:
```bash
npm run test
```

### Verified Test Suite (10 Passed):
- **Test 01**: Homepage loads with HTTP 200, valid title, SEO description, and zero console errors.
- **Test 02**: Every major section (`#hero`, `#about`, `#expertise`, `#experience`, `#work`, `#lab`, `#journal`, `#beyond-engineering`, `#contact`) is present, visible, and accessible.
- **Test 03**: Desktop navigation anchors smoothly scroll to sections.
- **Test 04**: Mobile hamburger drawer opens, lists all routes, and navigates correctly.
- **Test 05**: Primary CTA scrolls to work and Resume download link serves valid PDF content.
- **Test 06**: Case study and journal article modals open, render full specifications, and close via keyboard `Escape` or UI button.
- **Test 07**: Zero horizontal overflow on Desktop (1440px), Tablet (768px), and Mobile (375px).
- **Test 08**: Editorial portrait component contains clear placeholder label and verified profile metadata.
- **Test 09**: System respects `prefers-reduced-motion: reduce` without exceptions.
- **Test 10**: Beyond Engineering section displays cricket leadership (Eleven Chargers), roles (Wicketkeeping, Batting), and match photo frames.

---

## ✦ How to Customize

1. **Cricket Match Photographs**:
   To populate the match photo gallery, place your images in `src/assets/cricket/` and update the gallery entries in `src/data/cricket.ts`.
2. **Owner Portrait**:
   Place your studio photograph in `src/assets/portrait.jpg` and replace `<PortraitPlaceholder />` inside `src/sections/Hero.tsx`.
3. **GitHub Profile**:
   Update `contact.githubPlaceholder` inside `src/data/profile.ts` with your confirmed profile URL.
4. **Resume File**:
   Replace `public/Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf` with your updated resume document.

---

## ✦ Deploying to Netlify

This project is pre-configured with `netlify.toml`.

### Option A: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --build --prod
```

### Option B: Git Integration (Recommended)
1. Push this repository to GitHub or GitLab.
2. In Netlify Dashboard, click **Add new site** → **Import an existing project**.
3. Select your repository. Netlify will automatically detect:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.
