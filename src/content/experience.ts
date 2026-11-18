export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  location: string;
  kind: "work" | "education" | "leadership";
  points: string[];
}

/** Dates and titles copied verbatim from the resume. Newest first. */
export const timeline: TimelineEntry[] = [
  {
    period: "Sept. 2025 — Present",
    title: "Software Engineer (Full Stack & AI Engineer)",
    organization: "Bajaj Finserv — Product Engineering",
    location: "Pune, India",
    kind: "work",
    points: [
      "Selected from the AI Engineer cohort to join the newly formed product engineering unit, delivering full-stack and AI capabilities for ReqEase 2.0+ and related products.",
      "Designed and developed ReqEase 2.0+, an enterprise AI-powered requirements platform with 12+ microservices serving multiple business units.",
      "Led SaaSification: tenant-scoped data isolation, tenant-aware routing, onboarding flows and configuration management across 10+ repositories.",
      "Cross-team champion for the organization's AI SDLC harness; contributed to the technical harness and built an early-stage testing-harness capability in the team.",
      "Sole owner of an AI-enabled UI component library intended for horizontal reuse across products.",
    ],
  },
  {
    period: "Sept. 2025 — Apr. 2026",
    title: "AI Engineer",
    organization: "Bajaj Finserv",
    location: "Pune, India",
    kind: "work",
    points: [
      "Owned LLM-powered features for ReqEase: agentic workflows, prompt systems and AI quality automation.",
      "Built the AI Canvas on LangGraph and LangChain with streaming, reflection agents and persistent threads.",
      "Developed knowledge-base and BRD scoring engines using NLP and LLM-based evaluation pipelines.",
      "Integrated LangScout observability for tracing, token usage and cost analytics.",
    ],
  },
  {
    period: "Apr. 2024 — May 2025",
    title: "Departmental Placement Representative",
    organization: "Department of Mechanical Engineering, IIT Guwahati",
    location: "Guwahati, India",
    kind: "leadership",
    points: [
      "Coordinated pre-placement talks, interviews and aptitude tests for 80+ students.",
      "Ran workshops and one-to-one sessions to improve interview readiness.",
    ],
  },
  {
    period: "Apr. 2024 — Apr. 2025",
    title: "Campus Ambassador",
    organization: "Volvo Group India Pvt. Ltd.",
    location: "IIT Guwahati",
    kind: "leadership",
    points: ["Promoted company initiatives among 500+ students and coordinated workshops and information sessions."],
  },
  {
    period: "2023 — 2025",
    title: "M.Tech in Mechanical Engineering",
    organization: "Indian Institute of Technology (IIT) Guwahati",
    location: "Guwahati, India",
    kind: "education",
    points: [],
  },
];

/** Recognition listed on the resume. */
export const achievements: string[] = [
  "Certificate of Appreciation at Bajaj Finserv for first-year contributions, recognised among a cohort of 50+ new hires.",
  "Selected for the newly formed product engineering unit after seven months as an AI Engineer.",
  "Founded FitVerse AI as a solo technical founder.",
];
