// All site content lives here. Edit this file to customise the site.

export const profile = {
  name: "Mark McComb",
  title: "Backend Engineer",
  location: "Belfast, Northern Ireland",
  email: "markmccomb1@live.co.uk",
  linkedin: "https://www.linkedin.com/in/mark-mccomb-40203251",
  github: "", // Paste your GitHub URL here to show the link
  cv: "/Mark_McComb_CV.pdf",
  intro:
    "Backend engineer with 5+ years building Java and Spring Boot services for large-scale SaaS platforms. I care about performance, reliability and automated testing, and I like owning a problem from first scoping to production.",
  stats: [
    ["5+ years", "professional engineering"],
    ["~4x", "end-to-end speed-up, validated with k6"],
    ["First", "BEng Computer Science"],
  ],
};

export const about = {
  paragraphs: [
    "I am a software engineer specialising in backend development with Java and Spring. I have worked on a large-scale SaaS platform at Rapid7 and inside client engineering teams at Instil, including an Atlassian team.",
    "I am most useful on complex work: scoping the problem, proposing a design, shipping it safely and watching it in production. I work with product, design and senior stakeholders, and I mentor engineers along the way.",
    "Outside work I am learning Go and building iOS and Windows games with agentic AI workflows.",
  ],
  focus: [
    ["Backend services", "Java and Spring Boot in distributed, large-scale SaaS."],
    ["REST API design", "New APIs and application flows, delivered end to end."],
    ["Data and migrations", "PostgreSQL schemas managed with Flyway, plus OpenSearch and Redis/Valkey."],
    ["Access control", "Role-based access control and a legacy platform migration."],
    ["Performance", "k6 testing that proved a ~4x end-to-end improvement."],
    ["Quality", "Unit, integration and UI tests with CI/CD pipelines behind them."],
  ],
};

export const approach = [
  ["Test at every level", "JUnit, Mockito, WireMock and Testcontainers for fast feedback, Playwright for UI flows."],
  ["Measure before optimising", "k6 performance tests set the baseline and prove the result."],
  ["Roll out safely", "Rollout plans, migration tooling and validation checks before anything is retired."],
  ["Secure by design", "Role-based access control and security gates in the development workflow."],
  ["Own it in production", "Release monitoring, on-call tooling and fixes for time-critical data issues."],
  ["Share what I learn", "Code reviews, mentoring and design proposals the whole team can follow."],
];

export const skills = [
  { group: "Languages and frontend", items: ["Java", "Kotlin", "Python", "TypeScript", "React", "Go (learning)"] },
  { group: "Backend", items: ["Spring", "Spring Boot", "REST APIs", "GraphQL"] },
  { group: "Data and caching", items: ["PostgreSQL", "OpenSearch", "Redis/Valkey", "Flyway"] },
  { group: "Testing and performance", items: ["JUnit", "Mockito", "WireMock", "Testcontainers", "Playwright", "Selenium/WebDriver", "k6"] },
  { group: "CI/CD, tooling and cloud", items: ["Jenkins", "Bamboo", "Maven", "Git", "Docker", "AWS (exposure)", "Terraform (exposure)"] },
  { group: "Agentic AI and automation", items: ["Claude Code", "OpenAI Codex", "Kiro (exposure)", "Custom agentic skills", "Human review gates"] },
];

export const experience = [
  {
    role: "Software Engineer II",
    company: "Rapid7",
    period: "Apr 2024 – Present",
    location: "Belfast",
    summary: "Backend work across Platform Services and Endpoint Engineering, building Java and Spring Boot services in a large-scale SaaS environment.",
    points: [
      "Took technical ownership of the backend rework of a key customer-facing experience. After analysing the platform, I proposed an iterative delivery strategy, built a proof of concept and presented it to senior engineering leadership before leading the implementation.",
      "Reworked Java/Spring Boot services and APIs for performance and data consistency, reaching roughly 4x better end-to-end performance, validated with k6.",
      "Helped build a role-based access control solution: REST APIs, database changes and thorough automated tests.",
      "Led the migration off a legacy access-control platform: set the rollout strategy and wrote Python migration and validation tooling, which let the team retire the legacy solution.",
      "Introduced k6 performance testing and built Jenkins/Groovy CI/CD pipelines for Java/Spring applications.",
      "Built tooling to safely fix time-critical production data issues, and mentored engineers and interns while coordinating junior engineers’ delivery.",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Flyway", "Python", "k6", "Jenkins", "Groovy"],
  },
  {
    role: "Software Engineer II",
    company: "Instil Software",
    period: "Jun 2021 – Apr 2024",
    location: "Belfast",
    summary: "Joined as an intern in 2019, then Software Engineer I (Jun 2021) and II (Jan 2023), building Java and Spring backends inside client engineering teams.",
    points: [
      "Spent about two years in an Atlassian engineering team, maintaining Java/Spring applications and delivering new REST APIs and application flows.",
      "Owned development stories end to end with client engineers and product stakeholders, from implementation and automated testing to delivery.",
      "Wrote unit, integration and automated UI tests, and contributed performance improvements and CI/CD pipelines.",
      "Led feature work in a client team: broke down and coordinated work across engineers, reviewed code and stayed hands-on with TypeScript, React and Playwright.",
    ],
    tech: ["Java", "Spring", "TypeScript", "React", "Playwright"],
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  problem: string;
  decisions: string[];
  tech: string[];
  repo?: string; // add a link and it will appear on the card
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "Customer-facing experience rework",
    kind: "Backend rework, Rapid7",
    description: "Backend rework of a key customer-facing experience in a large SaaS platform.",
    problem: "The experience needed a backend rework on top of an existing platform.",
    decisions: [
      "Analysed the existing platform, then proposed an iterative delivery strategy as the alternative.",
      "Built a proof of concept to make the case before committing.",
      "Presented to senior engineering leadership, then led the backend implementation.",
    ],
    tech: ["Java", "Spring Boot"],
  },
  {
    name: "Service performance rework",
    kind: "Performance, Rapid7",
    description: "Reworked several Java/Spring Boot services and APIs to run faster and stay consistent.",
    problem: "Several services needed better end-to-end performance and data consistency.",
    decisions: [
      "Reworked services and APIs as a whole, not one endpoint at a time.",
      "Measured with k6, so the ~4x end-to-end gain is validated rather than estimated.",
      "Made k6 testing a standing practice for the team.",
    ],
    tech: ["Java", "Spring Boot", "k6"],
  },
  {
    name: "Role-based access control and legacy migration",
    kind: "Security and migration, Rapid7",
    description: "A role-based access control solution, and the migration that retired the legacy platform it replaced.",
    problem: "A legacy access-control platform had to be replaced with role-based access control.",
    decisions: [
      "REST APIs, database changes and automated tests delivered together.",
      "Schema changes versioned with Flyway.",
      "Rollout strategy defined up front, with Python tooling to migrate and validate data before retiring the legacy solution.",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Flyway", "Python"],
  },
  {
    name: "Agentic performance-testing suite",
    kind: "Tooling and automation, Rapid7",
    description: "A performance analysis and testing suite with reusable agentic skills for provisioning resources, running branch-level performance tests and analysing results.",
    problem: "Performance testing needed to be repeatable at branch level.",
    decisions: [
      "Reusable skills for provisioning, test runs and results analysis.",
      "Human review and approval gates throughout.",
      "Companion skills for on-call support and secure development, with security, code quality and performance checks.",
    ],
    tech: ["Claude Code", "k6", "Agentic skills"],
  },
  {
    name: "Games for iOS and Windows",
    kind: "Personal project",
    description: "Independent games built with OpenAI Codex.",
    problem: "A hands-on way to test agentic development from first design to shipped build.",
    decisions: ["Agentic workflows across design, implementation, testing and debugging."],
    tech: ["OpenAI Codex"],
  },
];

export const education = {
  school: "Queen's University Belfast",
  degree: "BEng Computer Science",
  period: "Sep 2017 – Jun 2021",
  grade: "First Class Honours",
};

export const certifications = [
  ["Google Cloud Certified Associate Cloud Engineer", "Google Cloud"],
  ["AWS Certified Cloud Practitioner", "Expired May 2025"],
];
