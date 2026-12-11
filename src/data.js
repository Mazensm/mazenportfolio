// Everything on the site lives here, so updating the portfolio never means touching layout code.

export const profile = {
  name: "Mazen Mohammed",
  headline: "Software engineer building iOS and full stack apps",
  intro:
    "Computer Science student at Virginia Commonwealth University, graduating May 2027. I've spent two summers as a software engineer intern at TELUS Digital, most recently building an iOS app for a banking client in Swift and SwiftUI. Outside of work I build apps people actually use, like the app that runs the student soccer league I organize.",
  location: "Alexandria, VA",
  email: "mazenmohammed.msm@gmail.com",
  linkedin: "https://www.linkedin.com/in/mazen-mohammed-a7143a2b3/",
  github: "https://github.com/Mazensm",
};

export const projects = [
  {
    name: "Pitchside",
    kind: "iOS",
    blurb:
      "iPhone app for running a rec soccer league: balanced fixture generator, live match scoring, league table with real tiebreakers, and Swift Charts stats.",
    repo: "https://github.com/Mazensm/pitchside-ios",
    stack: ["Swift", "SwiftUI", "SwiftData", "Swift Charts", "XCTest"],
  },
  {
    name: "Spendwise",
    kind: "iOS",
    blurb:
      "Privacy-first budgeting app with Decimal-exact money math, budgets that forecast overspending before it happens, and Face ID app lock.",
    repo: "https://github.com/Mazensm/spendwise-ios",
    stack: ["Swift", "SwiftUI", "SwiftData", "LocalAuthentication"],
  },
  {
    name: "Gather",
    kind: "Full stack",
    blurb:
      "Event platform for student orgs: RSVPs with an automatic, race-safe waitlist, QR ticket check-in, and an organizer dashboard.",
    repo: "https://github.com/Mazensm/gather-events",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Tailwind"],
  },
  {
    name: "Sentinel",
    kind: "Back end",
    blurb:
      "Uptime monitoring API: scheduled health checks, incidents, Slack/Discord webhook alerts, and uptime and p95 latency stats.",
    repo: "https://github.com/Mazensm/sentinel-uptime-api",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "pytest"],
  },
  {
    name: "Folio",
    kind: "Front end",
    blurb:
      "Resume builder with a live print-ready preview, three templates, PDF export, and a keyword checker against job postings.",
    live: "https://mazensm.github.io/folio-resume-builder/",
    repo: "https://github.com/Mazensm/folio-resume-builder",
    stack: ["React", "TypeScript", "Tailwind", "Zustand", "Vitest"],
  },
  {
    name: "SkillSync",
    kind: "Full stack",
    blurb:
      "Finds your skill gaps against real job postings and builds a prerequisite-ordered learning plan with time estimates.",
    live: "https://mazensm.github.io/skillsync/",
    repo: "https://github.com/Mazensm/skillsync",
    stack: ["TypeScript", "React", "Express", "Zod"],
  },
  {
    name: "InsightAI",
    kind: "AI",
    blurb:
      "Turns documents and meeting notes into summaries, action items with owners and due dates, and risks. OpenAI structured outputs or a built-in summarizer.",
    repo: "https://github.com/Mazensm/insightai",
    stack: ["Python", "FastAPI", "OpenAI API", "React"],
  },
];

export const experience = [
  {
    title: "Software Engineer Intern",
    org: "TELUS Digital",
    when: "May 2026 – Aug 2026",
    bullets: ["Building an iOS app for a banking client in Swift and SwiftUI."],
  },
  {
    title: "Software Engineer Intern",
    org: "TELUS Digital",
    when: "May 2025 – Aug 2025",
    bullets: [
      "Built and enhanced web apps used by Fortune 500 clients using Angular + TypeScript.",
      "Contributed across sprints: planning, demos, troubleshooting, and iterative improvements.",
      "Presented progress to stakeholders; gathered feedback to drive continuous improvement.",
    ],
  },
  {
    title: "Web Development Trainee",
    org: "Global Tech Experience",
    when: "Jan 2024 – May 2024",
    bullets: [
      "Shipped interactive web experiences with HTML, CSS, Bootstrap, and JavaScript.",
      "Integrated third-party APIs and practiced UX prototyping and documentation reading.",
      "Collaborated with a global team to complete technical tasks.",
    ],
  },
];

export const education = {
  school: "Virginia Commonwealth University",
  degree: "B.S. Computer Science",
  when: "Expected May 2027",
};

export const leadership = [
  { title: "Organizer, Richmond Super League", note: "Run a student indoor 6v6 soccer league at VCU" },
  { title: "Sudanese Student Association, VCU", note: "Help run the organization and its events" },
];

export const toolkit = [
  "Swift / SwiftUI",
  "TypeScript / JavaScript",
  "Python",
  "React / Next.js",
  "Node / Express",
  "FastAPI",
  "Angular",
  "PostgreSQL",
  "Docker",
  "Git / CI",
];
