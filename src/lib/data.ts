export const personalInfo = {
  name: "Dusty McCord",
  title: "Full Stack Software Engineer",
  location: "Portland, OR",
  email: "", // intentionally blank
  github: "https://github.com/dustatron",
  linkedin: "https://www.linkedin.com/in/dustymccord",
  website: "https://dustymccord.com",
  heroDescription:
    "I'm Dusty, a full stack software engineer in Portland. I've been at Apex Fintech Solutions since 2020. I came up on the front end, took on backend and infra work over time, and got deep into AI coding tools over the last couple years. Most of the work I'm proud of comes from fixing the stuff that slows everyone else down: giant TypeScript backlogs, slow local setups, low test coverage, and figuring out how to keep AI agents from shipping broken code. Before tech, I spent a decade as a video editor and motion designer for brands like Nike and Amazon.",
};

export const workExperience = [
  {
    position: "Full Stack Software Engineer",
    company: "Apex Fintech Solutions",
    location: "Portland, OR",
    period: "2026 - Present",
    achievements: [
      "Work across UI, backend services (Go, Node.js, GraphQL), tests, and deployment in a full-stack squad model",
      "Built shared AI agent tooling for other teams: internal marketplace plugins, a second-model code review skill (Gemini on Vertex AI), a documentation skill with evals, and a ticket-to-PR workflow with human approval gates",
      "Cut local environment setup from around three days with help down to about 25 minutes alone using a one-step Tilt stack that 20+ engineers rely on daily",
      "Halved local stack memory usage (10+ GB down to around 5 GB) with optional services, on-demand databases, and native ARM images",
      "Built a daily-use dev dashboard (Go and TypeScript) that fetches Okta and AWS Cognito tokens across front end and backend so a local stack behaves like a deployed one",
      "Added Stryker mutation testing so agent-written tests are checked for real assertions instead of coverage alone",
    ],
  },
  {
    position: "Front End Engineer",
    company: "Apex Fintech Solutions",
    location: "Portland, OR",
    period: "Nov 2020 - 2026",
    achievements: [
      "Cleared 10,000+ TypeScript errors in about two months using AI agents while 40 developers kept merging, then added a CI type-check gate that stopped weekly regressions",
      "Drove test coverage past the 70% target (up roughly 5x), owned coverage reporting across teams, and moved 320+ Storybook component tests into CI",
      "Established E2E testing with Cypress where none existed, later migrated to Playwright, and moved unit tests from Jest to Vitest",
      "Shipped three major frontend migrations (Angular to React, Redux to React Query and Zustand, REST to GraphQL) and set up the first AWS Cognito SSO login flow",
      "Led front end delivery for margin operations tools, coordinating weekly with a backend team eight time zones away",
      "Reviewed 1,900+ pull requests across the team and onboarded new developers and QA engineers with written docs and recorded walkthroughs",
    ],
  },
  {
    position: "Front End Shopify Developer",
    company: "Comic Cave PDX",
    location: "Portland, OR",
    period: "Sep 2020 - Nov 2020",
    achievements: [
      "Built a digital storefront for an independent comic retailer",
      "Gathered requirements, developed MVP, and created custom elements (Liquid, SCSS, JS)",
      "Trained client on Shopify admin interface",
    ],
  },
  {
    position: "Front End Developer Intern",
    company: "Theorem Agency",
    location: "Portland, OR",
    period: "Jun 2020 - Sep 2020",
    achievements: [
      "Built data-driven dashboards and React components consuming RESTful APIs",
      "Developed live game stats pages for Portland Trail Blazers using NBA API",
      "Added Redux/Redux Thunk for global state and built a login system with restricted views",
    ],
  },
];

export const projects = [
  {
    name: "PitchIn Hub",
    url: "https://www.pitchinhub.com",
    period: "2026 - Present",
    description:
      "Volunteer signup and event platform for schools and community groups, co-built with one partner using AI coding agents. Used by a Portland school, a North Portland food distribution nonprofit, and neighborhood associations.",
    highlights: [
      "Built most of the product features across TanStack Start, React, Express, TypeScript, and PostgreSQL, including recurring event series, waitlists, atomic reservations, and Stripe payments",
      "Cut hosting costs roughly 80% ($150+ down to $31/month) by migrating from managed AWS services to a single AWS VPS with self-hosted CI, analytics (Umami), and error tracking (GlitchTip)",
      "Built the end-to-end smoke suite, added pre-merge E2E gates, and wired up Stryker mutation testing for critical billing and reservation logic",
      "Used the project as a real-world test bed to compare AI coding tools across one production codebase (Claude Code, Codex, DeepSeek, Gemini)",
    ],
    tech: [
      "TypeScript",
      "React",
      "TanStack Start",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "AWS",
    ],
  },
];

export const skills = {
  Languages: ["TypeScript", "JavaScript", "Go", "Python", "SQL", "HTML", "CSS"],
  "AI & Agent Tooling": [
    "Claude Code",
    "Gemini (Vertex AI)",
    "OpenAI Codex",
    "Multi-Agent Workflows",
    "Human-in-the-Loop Gates",
    "Second-Model Review",
    "MCP (Client Setup)",
  ],
  Frontend: [
    "React",
    "Next.js",
    "TanStack Start",
    "Zustand",
    "React Query",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  "Backend & Data": [
    "Node.js",
    "Express",
    "GraphQL",
    "gRPC",
    "PostgreSQL",
    "Prisma",
    "REST APIs",
  ],
  "Testing & Quality": [
    "Playwright",
    "Vitest",
    "Stryker (Mutation Testing)",
    "Storybook",
    "Cypress",
    "React Testing Library",
  ],
  "Platform & DevEx": [
    "Docker",
    "Tilt",
    "Kubernetes (GitOps)",
    "Bazel",
    "GitHub Actions",
    "AWS (Cognito, SES, S3)",
    "CI/CD",
  ],
};

export const community = [
  {
    org: "Arbor Lodge Neighborhood Association",
    description:
      "Board chair (4 years on the board, elected chair in 2026). Help run a community dumpster and recycling day with 70+ volunteers, which is what pushed me to build PitchIn Hub. Also moved the association site to a platform non-developers can edit.",
  },
  {
    org: "PICA (Portland Institute for Contemporary Art)",
    description:
      "Migrated shopping cart and ticket sales from iframe to custom API-driven solution fully integrated into site",
  },
  {
    org: "Local Community & Gaming Sites",
    description:
      "Web support and maintenance for neighborhood groups, including a North Portland events site and a quarterly tabletop gaming convention site",
  },
];

export const priorCareer = {
  title: "Video Editor & Motion Designer",
  period: "2004 - 2019",
  description:
    "10+ years as a video editor and motion designer for Nike, Amazon, Cartoon Network, Adidas, and other major brands. Managed teams of freelancers and worked directly with clients and stakeholders to deliver high-quality content on tight deadlines.",
};

export const education = [
  {
    school: "Epicodus",
    program: "Full-Stack Development",
    years: "2020",
  },
  {
    school: "The Evergreen State College",
    program: "Studied Media",
    years: "2001 - 2003",
  },
];

export const certifications = [
  {
    name: "Claude Code 101",
    issuer: "Anthropic",
    year: "2026",
  },
];
