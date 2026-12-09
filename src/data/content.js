// ─────────────────────────────────────────────────────────────
// All professional site content lives here, separated from
// presentation — edit this file to update the site without
// touching components. Personal / scrapbook content lives in
// garden.js, guestbook.js and stickers.js next to this file.
//
// Source of truth: public/LorelaiRaras-Resume.pdf. When the PDF
// changes, update this file so the site and the PDF never disagree.
// ─────────────────────────────────────────────────────────────

export const links = {
  email: "lorelairaras@gmail.com",
  github: "https://github.com/lorelairaras",
  linkedin: "https://linkedin.com/in/lorelai-raras",
  resume: "./resume.html",
  resumePdf: "./LorelaiRaras-Resume.pdf",
  garden: "./garden.html",
  guestbook: "./guestbook.html",
  playground: "./playground.html",
  home: "./index.html",
  profileRepo: "https://github.com/lorelairaras/lorelairaras",
};

export const profile = {
  name: "Lorelai Mei Raras",
  shortName: "Lorelai Raras",
  role: "Business Systems Analyst",
  company: "BEfied",
  companyNote: "formerly Edufied Pte Ltd",
  location: "Philippines",
  timezone: "GMT+8",
  pronouns: "she/her",
  photo: "./profile-800.jpg",
  avatar: "./profile-320.jpg",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "workflow", label: "Workflow" },
  { id: "certifications", label: "Certifications" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

// Separate pages (not storybook sections)
export const pages = [
  { href: links.resume, label: "Resume" },
  { href: links.garden, label: "Garden" },
  { href: links.guestbook, label: "Guestbook" },
];

export const hero = {
  badges: ["Business Systems Analyst", "Software Delivery", "Technical Delivery"],
  greeting: "Hi, I’m",
  name: "Lorelai Raras",
  tagline: [
    { text: "A lot of my work happens between " },
    { text: "an idea", highlight: true },
    { text: " and " },
    { text: "a working product", highlight: true },
    { text: " — requirements, delivery coordination, testing, and a bit of frontend along the way." },
  ],
  chips: ["requirements & specs", "delivery coordination", "QA / UAT", "UI & frontend support"],
  openTo: "Hybrid, remote, and on-site opportunities",
  interestedIn: "Business systems, product delivery, QA, frontend, and data reporting",
  facts: [
    { label: "Pronouns", value: "she/her" },
    { label: "Based in", value: "Philippines (GMT+8)" },
    { label: "Education", value: "BS Information Technology, Cum Laude — Saint Louis University, 2026" },
    { label: "Now", value: "Business Systems Analyst at BEfied" },
  ],
};

export const quote = {
  text: "I create thoughtful work where systems, creativity, and clarity meet.",
  author: "Lorelai Raras",
};

export const about = {
  paragraphs: [
    "Hi, I’m Lorelai! I’m a Business Systems Analyst with a background in Information Technology. A lot of my work happens between an idea and a working product, from understanding what people need and organizing requirements to coordinating development, testing, and getting systems ready for actual use.",
    "I enjoy problem-solving, working with people, and figuring out how to make things easier to understand and use. Outside work, I like building websites, experimenting with different designs, and learning new things whenever something catches my interest.",
  ],
  offTheClock: [
    { label: "Lifestyle & creative", value: "Cooking, thrifting, photography, reading, films and series, music, concerts, and documentaries" },
    { label: "Outdoor & culture", value: "Hiking, nature walks, swimming, cycling, sightseeing, cultural events, and travelling" },
    { label: "Technology", value: "Exploring AI tools, digital products, and productivity apps" },
    { label: "Currently learning", value: "Technical business analysis, data reporting, and frontend interactions" },
  ],
};

// From resume — written for the web. Keep confidential client details out.
export const experience = [
  {
    role: "Business Systems Analyst",
    company: "BEfied",
    companyNote: "formerly Edufied Pte Ltd",
    meta: "Singapore · Remote",
    period: "May 2026 – Present",
    bullets: [
      "Led software delivery for client projects from requirements and solution planning through development, testing, launch, and handover.",
      "Managed a standalone events platform through launch, maintaining the Jira backlog and coordinating feature priorities, stakeholder reviews, and release readiness.",
      "Worked with clients and internal teams to map workflows, clarify business rules, and document what each change needed to achieve and how it would be tested.",
      "Planned user acceptance testing (UAT), prepared scenarios from agreed requirements, and guided stakeholders through testing.",
      "Investigated live issues, coordinated fixes with developers and QA, and verified changes against client requirements.",
      "Supported client onboarding and handover with product demos, walkthroughs, and user guides, and tracked feedback and improvement requests after launch.",
    ],
  },
  {
    role: "Business Systems Analyst Intern",
    company: "BEfied",
    companyNote: "formerly Edufied Pte Ltd",
    meta: "Singapore · Remote",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "Supported the Membership Management System from planning through development: gathered requirements through stakeholder interviews, mapped workflows, user roles, and data flows, and documented specifications in Confluence.",
      "Turned requirements into Figma wireframes, then built and refined screens for membership applications, approvals, payments, and account access.",
      "Worked with designers and developers to improve consistency across screens and email templates.",
      "Documented event and form workflows, prepared user walkthroughs, and helped improve the interface and onboarding for a digital business card product.",
      "Supported sprint planning, tracked work in Jira, reviewed features against requirements, and helped coordinate UAT.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Saint Louis University",
  location: "Baguio City, Philippines",
  year: "2026",
  honors: "Cum Laude",
  note: "Capstone: Ticket Monitoring System for the Center for Culture and the Arts (grade: 93%)",
};

export const skillIcons = [
  { label: "Jira", symbol: "◆" },
  { label: "Confluence", symbol: "▤" },
  { label: "Figma", symbol: "✎" },
  { label: "React", symbol: "⚛" },
  { label: "Tailwind", symbol: "≋" },
  { label: "SQL", symbol: "⌗" },
];

// `learning: true` marks a group I’m still building up, not something I
// use professionally yet. Items come from the resume skills section.
export const skillGroups = [
  {
    title: "Business & Systems Analysis",
    symbol: "✦",
    items: [
      "Requirements elicitation",
      "Process & gap analysis",
      "User stories & acceptance criteria",
      "Business rules",
      "Workflow mapping",
      "Traceability",
      "Stakeholder management",
    ],
  },
  {
    title: "Product & Project Delivery",
    symbol: "☾",
    items: [
      "Agile / Scrum",
      "Backlog refinement & prioritization",
      "Functional specifications",
      "Release readiness & handover",
      "Client communication",
    ],
  },
  {
    title: "Testing & Quality Assurance",
    symbol: "♡",
    items: [
      "UAT coordination",
      "Functional, integration & regression testing",
      "API validation",
      "Defect management",
      "Root-cause analysis",
    ],
  },
  {
    title: "Frontend & Development",
    symbol: "⟡",
    items: ["HTML · CSS · Tailwind CSS", "JavaScript · TypeScript", "React · Next.js", "Python · SQL · MySQL", "Responsive UI"],
  },
  {
    title: "UI/UX & Design",
    symbol: "✧",
    items: ["Figma · Miro", "Wireframing", "UI/UX improvements", "Lucidchart · Canva"],
  },
  {
    title: "Tools & Collaboration",
    symbol: "⋆",
    items: [
      "Jira · Confluence · Notion · ClickUp",
      "Git · GitHub · Bitbucket",
      "HubSpot · Airtable",
      "Microsoft Office · Google Workspace",
      "Docker Compose · AWS · GCP · Azure (working familiarity)",
    ],
  },
  {
    title: "Currently Learning",
    symbol: "☆",
    learning: true,
    items: [
      "Technical business analysis",
      "Data reporting & dashboards",
      "Python for analysis",
      "Frontend interactions & animation",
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
    text: "Verify against requirements and actual system behavior.",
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
// `demo` / `repo`: null hides the button.
// `evidence` says how real each project is, so nothing reads as more finished
// than it is. Use one of these keys; the Projects section shows the label
// on each card plus a legend underneath.
export const evidenceLabels = {
  working: { label: "Working", text: "live and usable" },
  prototype: { label: "Prototype", text: "partly built, still changing" },
  mockup: { label: "Mockup", text: "design only, not built" },
  simulated: { label: "Simulated", text: "fictional scenario or sample data" },
  academic: { label: "Academic", text: "university team project" },
};

export const projects = [
  {
    symbol: "☾",
    title: "Personal Portfolio",
    shot: null,
    status: "Live · always growing",
    evidence: "working",
    role: "Designer & developer",
    description: "My own website, and a place to experiment with frontend design. You’re looking at it!",
    detail:
      "Storybook-style navigation, a channel menu, a digital garden, and a guestbook with a drawing board. Built with content kept separate from components so it’s easy to keep growing.",
    tags: ["React", "Vite", "Tailwind CSS", "GitHub Actions", "Accessibility"],
    demo: "https://lorelairaras.github.io/Portfolio/",
    repo: "https://github.com/lorelairaras/Portfolio",
  },
  {
    symbol: "⟡",
    title: "LifeOS Dashboard",
    shot: null,
    status: "In progress",
    evidence: "prototype",
    role: "Designer & developer",
    description: "An ongoing personal dashboard project focused on productivity and interface design.",
    detail:
      "Planned the way I’d spec a system — entities, flows, and states — then built as a frontend experiment in dashboard layout and component structure.",
    tags: ["React", "Dashboard UI", "State management"],
    demo: "https://lorelairaras.github.io/LifeOS-Dashboard/",
    repo: null,
  },
  {
    symbol: "✧",
    title: "Ticket Monitoring System",
    shot: null,
    status: "Academic · 2025",
    evidence: "academic",
    role: "Project manager & business analyst",
    org: "Saint Louis University, Center for Culture and the Arts",
    description:
      "A capstone project for ticket allocation, sales tracking, and remittance logging. I handled the project management side, not the code.",
    detail:
      "Coordinated scope, timelines, and stakeholder communication; gathered requirements, mapped workflows, clarified business rules, and led the documentation the development team built from.",
    tags: ["Project management", "Requirements", "Stakeholder coordination", "Workflow mapping", "Documentation"],
    demo: null,
    repo: null,
  },
  {
    symbol: "♡",
    title: "Frontend Experiments",
    shot: null,
    status: "Ongoing",
    evidence: "prototype",
    role: "Developer",
    description: "Smaller responsive design and interaction projects — where I try layouts and ideas before they go anywhere else.",
    detail: "Each one focuses on something different: layout systems, forms, accessibility, or a small interaction.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    demo: null,
    repo: "https://github.com/lorelairaras",
  },
];

// Coursera credential URLs are public verification pages. `url: null` means
// the course is listed on the resume but no credential link has been added yet —
// paste the link here when you have it.
const cred = (id) => `https://www.coursera.org/account/accomplishments/records/${id}`;

const certGroups = [
  {
    title: "Project Management",
    items: [
      { name: "Foundations of Project Management", issued: "Apr 2026", url: cred("31IK3O60HJG9") },
      { name: "Foundations of Agile Project Management", issued: "May 2026", url: cred("NJRWU0H7XNUO") },
      { name: "Implement the Scrum Framework", issued: "2026", url: null },
      { name: "Organize Projects and Measure Productivity with Scrum", issued: "2026", url: null },
    ],
  },
  {
    title: "Data & Business Intelligence",
    items: [
      { name: "Foundations of Data Science", issued: "Jun 2026", url: cred("0VUB0M75YQ5C") },
      { name: "Foundations of Business Intelligence", issued: "May 2026", url: cred("G1H24WA6BKQG") },
      { name: "Introducing Data Analytics and Analytical Thinking", issued: "May 2026", url: cred("7ZJCIXGF8P7G") },
      { name: "Make Data-Driven Decisions", issued: "2026", url: null },
      { name: "Ask Effective Questions", issued: "2026", url: null },
      {
        name: "Foundations: Data, Data, Everywhere",
        issued: "Apr 2026",
        url: "https://www.coursera.org/account/accomplishments/verify/XH6BV2B5T9PK",
      },
    ],
  },
  {
    title: "AI & Prompting",
    items: [
      { name: "Introduction to AI", issued: "May 2026", url: cred("ZIXI0EE6WUDH") },
      { name: "Discover the Art of Prompting", issued: "May 2026", url: cred("75NVRGMMDCX3") },
      { name: "Design Prompts for Everyday Work Tasks", issued: "2026", url: null },
      { name: "Maximize Productivity With AI Tools", issued: "May 2026", url: cred("YVGQEPO8SROB") },
      { name: "Use AI Responsibly", issued: "May 2026", url: cred("FE1YJNPP9JXO") },
      { name: "Start Writing Prompts like a Pro", issued: "May 2026", url: cred("14EDVGVGUUHI") },
      { name: "Stay Ahead of the AI Curve", issued: "May 2026", url: cred("ENI1N5CECHPQ") },
      { name: "Uncover Your Transferable Skills with AI", issued: "May 2026", url: cred("XYM422XZEU4C") },
    ],
  },
  {
    title: "IT & Cybersecurity",
    items: [
      { name: "Foundations of Cybersecurity", issued: "Apr 2026", url: cred("WKWDP2NTRDMA") },
      { name: "Technical Support Fundamentals", issued: "Jun 2026", url: cred("FL8YRGV4N109") },
      { name: "Network Architecture", issued: "May 2026", url: cred("HHH5L7PFBG2W") },
      { name: "Network Operations", issued: "2026", url: null },
      { name: "Secure Against Network Intrusions", issued: "2026", url: null },
    ],
  },
  {
    title: "Professional & Stakeholder Skills",
    items: [
      { name: "Working Effectively with Stakeholders", issued: "May 2026", url: cred("7D7SMLLWXX4W") },
      { name: "Always Remember the Stakeholder", issued: "2026", url: null },
      { name: "Organizing Communication and Documentation", issued: "2026", url: null },
      { name: "Create a High-Performing Team", issued: "May 2026", url: cred("7BG7W8UVS46R") },
      { name: "Capture and Captivate Your Audience", issued: "May 2026", url: cred("MIC011YP7BBD") },
    ],
  },
  {
    title: "Programming",
    items: [
      { name: "Crash Course on Python", issued: "Jun 2026", url: cred("ANSQ9ML6BCVZ") },
      { name: "Hello, Python!", issued: "May 2026", url: cred("GR7AAFC389KN") },
      { name: "Functions and Conditional Statements", issued: "2026", url: null },
      { name: "Loops and Strings", issued: "2026", url: null },
    ],
  },
  {
    title: "UX & Digital Marketing",
    items: [
      { name: "Foundations of User Experience (UX) Design", issued: "May 2026", url: cred("JU3VRVD0Y12A") },
      { name: "Foundations of Digital Marketing and E-commerce", issued: "Jun 2026", url: cred("SJVTE478HN8V") },
      { name: "Listening and Engagement on Social Media", issued: "2026", url: null },
      { name: "Transform Engagement into Customers", issued: "Jun 2026", url: cred("WVFNU701J6WM") },
    ],
  },
];

const certTotal = certGroups.reduce((sum, g) => sum + g.items.length, 0);

export const certifications = {
  total: certTotal,
  summary: `${certTotal} courses · Google / Coursera · 2026 — linked titles open their verified credential`,
  groups: certGroups,
};

export const services = [
  {
    title: "Requirements & Analysis",
    text: "Gathering requirements, writing specifications, mapping workflows, and clarifying business rules.",
  },
  {
    title: "Delivery Coordination",
    text: "Backlogs, timelines, stakeholder reviews, release readiness, and handover.",
  },
  {
    title: "Testing & QA Support",
    text: "UAT planning, test scenarios mapped to requirements, defect tracking, and validation.",
  },
  {
    title: "Frontend & Design Support",
    text: "Responsive frontend builds, wireframes, and UI/UX improvements.",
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
  successMessage: "Message sent — thank you! I’ll get back to you soon. ♡",
  errorMessage: "Something went wrong — email me directly instead?",
};
