// Everything on the site lives here, so updating the portfolio never means touching layout code.

export const profile = {
  name: "Mazen Mohammed",
  headline: "Software engineer building iOS, web and backend systems",
  intro:
    "Computer Science student at Virginia Commonwealth University, graduating May 2027. I've spent two summers as a software engineer intern at TELUS Digital, most recently building an iOS app for a banking client in Swift and SwiftUI. Outside of work I build software for real problems: an encrypted messenger that works without internet, a camera assistant for blind users, and a medication safety app.",
  location: "Alexandria, VA",
  email: "mazenmohammed.msm@gmail.com",
  linkedin: "https://www.linkedin.com/in/mazen-mohammed-a7143a2b3/",
  github: "https://github.com/Mazensm",
};

export const projects = [
  {
    name: "Relay",
    kind: "iOS",
    blurb:
      "Encrypted messenger that works with no internet: messages hop phone to phone over Bluetooth with store-and-forward routing. Ed25519 signatures, per-message X25519 + ChaCha20-Poly1305, safety numbers.",
    repo: "https://github.com/Mazensm/relay-ios",
    stack: ["Swift", "MultipeerConnectivity", "CryptoKit", "SwiftUI", "XCTest"],
  },
  {
    name: "Lumen",
    kind: "iOS",
    blurb:
      "On-device camera assistant for blind and low-vision people: reads text aloud, identifies US bills, describes scenes and where people are, and turns light into sound.",
    repo: "https://github.com/Mazensm/lumen-ios",
    stack: ["Swift", "Vision", "AVFoundation", "SwiftUI", "Accessibility"],
  },
  {
    name: "MedSafe",
    kind: "iOS",
    blurb:
      "Medication reminders that catch dangerous drug interactions and accidental double doses. Scans pharmacy labels, enforces as-needed limits, and pulls official FDA labels.",
    repo: "https://github.com/Mazensm/medsafe-ios",
    stack: ["Swift", "SwiftData", "VisionKit", "UserNotifications", "openFDA"],
  },
  {
    name: "Payments Ledger",
    kind: "Back end",
    blurb:
      "Double-entry payments ledger API with idempotency keys, deadlock-free concurrent transfers, reversals, and database-enforced invariants, tested against real Postgres.",
    repo: "https://github.com/Mazensm/payments-ledger",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Testcontainers"],
  },
  {
    name: "safe-redact",
    kind: "Front end",
    blurb:
      "Real PDF and photo redaction in the browser: flattens pages so hidden text is actually gone, verifies the output, auto-detects PII, and strips photo GPS. Nothing is uploaded.",
    live: "https://mazensm.github.io/safe-redact/",
    repo: "https://github.com/Mazensm/safe-redact",
    stack: ["TypeScript", "pdf.js", "pdf-lib", "Vite", "Playwright"],
  },
  {
    name: "pii-shield",
    kind: "Python",
    blurb:
      "Library, CLI and API that finds and redacts personal data before it reaches logs or LLMs, with validated detectors and reversible pseudonymization. 100% precision/recall on its benchmark.",
    repo: "https://github.com/Mazensm/pii-shield",
    stack: ["Python", "FastAPI", "mypy strict", "pytest", "PyPI-ready"],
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
    name: "Spendwise",
    kind: "iOS",
    blurb:
      "Privacy-first budgeting app with Decimal-exact money math, budgets that forecast overspending before it happens, and Face ID app lock.",
    repo: "https://github.com/Mazensm/spendwise-ios",
    stack: ["Swift", "SwiftUI", "SwiftData", "LocalAuthentication"],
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
  "Java / Spring Boot",
  "TypeScript / JavaScript",
  "Python",
  "React / Next.js",
  "Node / Express",
  "FastAPI",
  "Angular",
  "PostgreSQL",
  "Docker",
  "Cryptography (CryptoKit)",
  "Git / CI",
];
