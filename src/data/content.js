// ─────────────────────────────────────────────────────────────
// All site content lives here, separated from presentation —
// edit this file to update the site without touching components.
// ─────────────────────────────────────────────────────────────

export const links = {
  email: "lorelairaras@gmail.com",
  github: "https://github.com/lorelairaras",
  linkedin: "https://linkedin.com/in/lorelai-raras/",
  resume: "./resume.html",
  resumePdf: "./Lorelai-Raras-Resume.pdf",
  profileRepo: "https://github.com/lorelairaras/lorelairaras",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "workflow", label: "Workflow" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  badges: ["Business System Analyst", "Systems & Documentation", "Front-End Development"],
  greeting: "Hello, I’m",
  name: "Lorelai Raras",
  tagline: [
    { text: "I work where " },
    { text: "business needs", highlight: true },
    { text: " meet " },
    { text: "technical solutions", highlight: true },
    { text: " — requirements, systems documentation, and the front-end work to prototype them." },
  ],
  chips: ["requirements engineering", "UAT & QA support", "AI-assisted prototyping", "data & analytics"],
  openTo: "Hybrid, Remote, On-site, and Volunteer opportunities",
  interestedIn: "Business Systems, Product, Design Support, Research, Data, and Creative Work",
  facts: [
    { label: "Pronouns", value: "she/her" },
    { label: "Based in", value: "Philippines (GMT+8)" },
    { label: "Education", value: "BS Information Technology, Saint Louis University — Latin honors" },
    { label: "Focus", value: "Business systems · front-end · data" },
  ],
};

export const quote = {
  text: "I create thoughtful work where systems, creativity, and clarity meet.",
  author: "Lorelai Raras",
};

export const about = {
  paragraphs: [
    [
      { text: "I’m " },
      { text: "Lorelai Raras", strong: true },
      { text: ", a BS Information Technology graduate with Latin honors from Saint Louis University, working as a " },
      { text: "Business System Analyst at Edufied", strong: true },
      {
        text: " — a remote SaaS/EdTech company where I sit between Product, Development, and QA.",
      },
    ],
    [
      {
        text: "My job is making sure what gets built is what was actually needed. I turn stakeholder interviews into functional specifications, map workflows, coordinate UAT, and prototype requirements into testable interfaces before development begins.",
      },
    ],
    [
      { text: "Outside work I build front-end projects and study " },
      { text: "data analytics and product thinking", strong: true },
      {
        text: ". This site is one of those projects — designed and developed end to end.",
      },
    ],
  ],
  obsessions: [
    { label: "Hobbies", value: "Listening to music, anime, manhwa, and novels" },
    { label: "Currently learning", value: "Power BI, deeper SQL, Python for analysis, Three.js" },
    { label: "Tools I reach for", value: "Claude, React, Figma, Notion, Power BI" },
  ],
};

// From resume — condensed for the web
export const experience = [
  {
    role: "Business System Analyst",
    company: "Edufied Pte Ltd",
    meta: "Remote · SaaS / EdTech",
    period: "Jan 2026 – Present",
    bullets: [
      "Elicit and document business and system requirements through stakeholder interviews, process walkthroughs, and document review.",
      "Maintain the team’s source-of-truth documentation: functional specs, workflow diagrams, process maps, user stories, and acceptance criteria used by Product, Dev, and QA.",
      "Support Agile delivery — sprint planning, backlog refinement, reviews — tracking deliverables and blockers in Jira and Confluence.",
      "Coordinate UAT: map test scenarios to requirements, track defects, and feed findings back into the development pipeline.",
      "Review Playwright end-to-end test coverage and document implementation gaps across analytics, dashboard sync, and content workflows.",
      "Prototype requirements into testable interface behavior with AI tooling, reducing validation cycle time.",
    ],
  },
];

export const education = {
  degree: "BS Information Technology",
  school: "Saint Louis University",
  year: "2026",
  honors: "Graduated with Latin honors", // TODO: specify (cum laude / magna cum laude / summa cum laude)
};

export const skillIcons = [
  { label: "React", symbol: "⚛" },
  { label: "JavaScript", symbol: "JS" },
  { label: "TypeScript", symbol: "TS" },
  { label: "Python", symbol: "Py" },
  { label: "Power BI", symbol: "◫" },
  { label: "AI Tools", symbol: "✧" },
];

export const skillGroups = [
  {
    title: "Business Analysis",
    symbol: "✦",
    items: [
      "Requirements Gathering",
      "Business Process & Gap Analysis",
      "User Stories & Acceptance Criteria",
      "Functional Specifications",
      "Workflow Documentation",
      "UAT Planning & Execution",
      "Source-to-Documentation Traceability",
    ],
  },
  {
    title: "Development & Data",
    symbol: "☾",
    items: [
      "JavaScript / TypeScript",
      "React · Next.js · Tailwind CSS",
      "HTML / CSS · Responsive UI",
      "Python",
      "SQL · PostgreSQL · MySQL · MongoDB",
      "Prisma · Power BI",
    ],
  },
  {
    title: "Tools & AI Workflows",
    symbol: "♡",
    items: [
      "Jira · Confluence · Notion · Miro · ClickUp",
      "Git · GitHub · Bitbucket",
      "Figma · Canva · Lucidchart",
      "Claude · ChatGPT · Cursor · Replit · Copilot",
      "Azure · GCP · AWS · Docker Compose",
      "Microsoft Office · Google Workspace · Airtable",
    ],
  },
];

export const workflowIntro =
  "How I take a project from idea to delivered system. The order matters: structure before content, scope before design, and nothing ships untested or undocumented.";

export const workflow = [
  {
    step: "01",
    title: "Discovery & Scope",
    text: "Understand the problem before proposing anything.",
    points: [
      "Stakeholder interviews, process walkthroughs, and document review",
      "Lock what's in and out of scope before any design or build starts",
      "Name the decision-makers — every domain gets an owner",
    ],
  },
  {
    step: "02",
    title: "Structure",
    text: "Set up the skeleton before writing a single requirement.",
    points: [
      "One index as the single source of truth — if it isn't registered, it doesn't exist",
      "One document, one purpose: a scope doc is not a spec is not a business-rules doc",
      "Everything versioned from day one; old versions archived, never deleted",
    ],
  },
  {
    step: "03",
    title: "Requirements & Design",
    text: "Turn discovery into specifications a team can build from.",
    points: [
      "Source-grounded drafting only — no invented features",
      "User stories with acceptance criteria; workflows and states mapped explicitly",
      "Decisions logged with their rationale, so 'why' survives the people who knew",
    ],
  },
  {
    step: "04",
    title: "Build & Traceability",
    text: "Support implementation while keeping every thread connected.",
    points: [
      "Every requirement traces to a screen, an API, and a test — no orphans",
      "Prototype ideas before dev commits to them",
      "Changelogs on every document and release",
    ],
  },
  {
    step: "05",
    title: "Validate",
    text: "Verify against requirements, not against vibes.",
    points: [
      "UAT scenarios mapped one-to-one to requirements",
      "Defects tracked, triaged, and fed back into the pipeline",
      "When reality drifts from the docs, the docs get fixed the same sprint — drift is a bug",
    ],
  },
  {
    step: "06",
    title: "Release & Iterate",
    text: "Ship deliberately, then keep listening.",
    points: [
      "Release notes and sign-off before anything goes live",
      "Post-launch feedback and incidents feed the next cycle",
      "Documentation stays current — an audit could happen tomorrow",
    ],
  },
];

export const workflowPrinciples = [
  "structure before content",
  "scope before design",
  "every requirement gets an ID, a screen, an API, and a test",
  "docs that drift from reality are bugs",
];

// Screenshots: drop PNGs into public/projects/ (16:9 crops work best) and set
// each project's `shot` to "./projects/<file>.png" — cards render them in a
// little browser-window frame automatically. `shot: null` hides the frame.
export const projects = [
  {
    symbol: "✧",
    title: "Ticket Monitoring System",
    shot: null,
    status: "Academic · 2025",
    org: "Saint Louis University, Center for Culture and the Arts",
    description:
      "Centralized platform for ticket allocation, sales tracking, and remittance logging — led end-to-end planning as Product Lead, from stakeholder interviews to engineering-ready documentation.",
    detail:
      "Owned scope, timeline, and stakeholder communication; produced requirements specs, workflow diagrams, and user guides supporting development, QA, and adoption.",
    tags: ["Requirements", "Workflow Mapping", "Documentation", "React", "MySQL"],
    link: null,
  },
  {
    symbol: "☾",
    title: "This Portfolio",
    shot: null /* TODO: "./projects/portfolio.png" */,
    status: "Live",
    org: "lorelairaras.github.io/Portfolio",
    description:
      "Personal portfolio designed and developed end to end — component-driven React with a custom design system and a storybook-style page navigation.",
    detail:
      "React + Vite + Tailwind CSS, deployed to GitHub Pages through CI. Dark/light theming, reduced-motion support, content separated from components.",
    tags: ["React", "Vite", "Tailwind CSS", "GitHub Actions"],
    link: "https://github.com/lorelairaras/Portfolio",
  },
  {
    symbol: "⟡",
    title: "LifeOS Dashboard",
    shot: null /* TODO: "./projects/lifeos.png" */,
    status: "In development",
    org: "lorelairaras.github.io/LifeOS-Dashboard",
    description:
      "A personal productivity dashboard — planned and structured the way I would spec a system: entities, flows, and states.",
    detail:
      "Front-end build exploring dashboard layout, state handling, and component architecture. Currently being rebuilt.",
    tags: ["React", "Dashboard UI", "State Management"],
    link: "https://lorelairaras.github.io/LifeOS-Dashboard/",
  },
  {
    symbol: "♡",
    title: "Frontend Mentor Challenges",
    shot: null,
    status: "Ongoing",
    org: "Practice portfolio",
    description:
      "Responsive layouts, component structure, and clean UI implementation — regular practice across grids, forms, and interactive components.",
    detail: "Each build focuses on a different area: layout systems, accessibility, component design.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    link: null,
  },
];

// Coursera credential URLs are public verification pages
const cred = (id) => `https://www.coursera.org/account/accomplishments/records/${id}`;

export const certifications = {
  summary: "24 certificates · Google / Coursera · 2026 — each links to its verified credential",
  groups: [
    {
      title: "AI & Prompt Engineering",
      count: 7,
      items: [
        { name: "Introduction to AI", issued: "May 2026", url: cred("ZIXI0EE6WUDH") },
        { name: "Discover the Art of Prompting", issued: "May 2026", url: cred("75NVRGMMDCX3") },
        { name: "Start Writing Prompts like a Pro", issued: "May 2026", url: cred("14EDVGVGUUHI") },
        { name: "Maximize Productivity With AI Tools", issued: "May 2026", url: cred("YVGQEPO8SROB") },
        { name: "Use AI Responsibly", issued: "May 2026", url: cred("FE1YJNPP9JXO") },
        { name: "Stay Ahead of the AI Curve", issued: "May 2026", url: cred("ENI1N5CECHPQ") },
        { name: "Uncover Your Transferable Skills with AI", issued: "May 2026", url: cred("XYM422XZEU4C") },
      ],
    },
    {
      title: "Data & Business Intelligence",
      count: 4,
      items: [
        { name: "Foundations of Data Science", issued: "Jun 2026", url: cred("0VUB0M75YQ5C") },
        { name: "Foundations: Data, Data, Everywhere", issued: "Apr 2026", url: "https://www.coursera.org/account/accomplishments/verify/XH6BV2B5T9PK" },
        { name: "Introducing Data Analytics and Analytical Thinking", issued: "May 2026", url: cred("7ZJCIXGF8P7G") },
        { name: "Foundations of Business Intelligence", issued: "May 2026", url: cred("G1H24WA6BKQG") },
      ],
    },
    {
      title: "Project Management & Agile",
      count: 4,
      items: [
        { name: "Foundations of Project Management", issued: "Apr 2026", url: cred("31IK3O60HJG9") },
        { name: "Foundations of Agile Project Management", issued: "May 2026", url: cred("NJRWU0H7XNUO") },
        { name: "Create a High-Performing Team", issued: "May 2026", url: cred("7BG7W8UVS46R") },
        { name: "Working Effectively with Stakeholders", issued: "May 2026", url: cred("7D7SMLLWXX4W") },
      ],
    },
    {
      title: "Tech Foundations",
      count: 5,
      items: [
        { name: "Crash Course on Python", issued: "Jun 2026", url: cred("ANSQ9ML6BCVZ") },
        { name: "Hello, Python!", issued: "May 2026", url: cred("GR7AAFC389KN") },
        { name: "Technical Support Fundamentals", issued: "Jun 2026", url: cred("FL8YRGV4N109") },
        { name: "Network Architecture", issued: "May 2026", url: cred("HHH5L7PFBG2W") },
        { name: "Foundations of Cybersecurity", issued: "Apr 2026", url: cred("WKWDP2NTRDMA") },
      ],
    },
    {
      title: "Design, Marketing & Communication",
      count: 4,
      items: [
        { name: "Foundations of User Experience (UX) Design", issued: "May 2026", url: cred("JU3VRVD0Y12A") },
        { name: "Capture and Captivate Your Audience", issued: "May 2026", url: cred("MIC011YP7BBD") },
        { name: "Foundations of Digital Marketing and E-commerce", issued: "Jun 2026", url: cred("SJVTE478HN8V") },
        { name: "Transform Engagement into Customers", issued: "Jun 2026", url: cred("WVFNU701J6WM") },
      ],
    },
  ],
};

export const services = [
  {
    title: "Research & Analysis",
    text: "Research support, information gathering, summaries, and practical insights for projects and workflows.",
  },
  {
    title: "Documentation & Systems",
    text: "Process documentation, workflow mapping, system notes, and business/system support tasks.",
  },
  {
    title: "Creative & Design Support",
    text: "Design tasks, layouts, Canva and Figma work, and visually organized presentation materials.",
  },
  {
    title: "Frontend & Admin Support",
    text: "Front-end builds, virtual assistance, data annotation, and organized support work.",
  },
];

export const dividers = {
  hero: "✦ ☾ ✦",
  about: "♡ ✦ ♡",
  skills: "༺✧༻",
  workflow: "☾ ⋆ ☾",
  projects: "♡ ☾ ♡",
  certifications: "✮ ⋆ ✮",
  services: "✦ ♡ ✦",
};

// ── contact form ──
// Sign up free at https://formspree.io → create a form → paste its ID here
// (e.g. "mqkrvjzw"). Until then the form falls back to opening the visitor's
// email client with the message pre-filled, so it works either way.
export const contactForm = {
  formspreeId: "", // TODO: paste your Formspree form ID
  successMessage: "Message sent — thank you! I’ll get back to you soon. ✦",
  errorMessage: "Something went wrong — email me directly instead?",
};

