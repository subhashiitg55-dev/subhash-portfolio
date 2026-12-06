import type { ArchitectureId } from "./architecture";

export type CapabilityStatus = "live" | "in-migration";

export interface Metric {
  value: string;
  label: string;
}

export interface TitledDetail {
  title: string;
  detail: string;
}

export interface CaseStudy {
  overview: string[];
  problem: string[];
  challenges: TitledDetail[];
  architecture?: ArchitectureId;
  architectureNotes: string[];
  decisions: TitledDetail[];
  workflow?: { steps: TitledDetail[]; loopNote?: string };
  implementation: TitledDetail[];
  security: string[];
  contributions: string[];
  outcomes: Metric[];
  /** Plain-language statement of what is evidenced and what is not. */
  outcomeNote?: string;
  capabilities?: { label: string; status: CapabilityStatus }[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  context: string;
  role: string;
  summary: string;
  tech: string[];
  highlights: string[];
  flagship?: boolean;
  caseStudy: CaseStudy;
  links?: { label: string; href: string }[];
}

const enterpriseWorkflowPlatform: Project = {
  slug: "enterprise-ai-workflow-platform",
  title: "Enterprise AI Workflow Automation Platform",
  tagline: "Enterprise AI requirements engineering platform",
  category: "Enterprise AI Platform",
  context: "Bajaj Finserv · Team project",
  role: "Software Engineer (Full Stack & AI)",
  summary:
    "A multi-tenant, role-based, audited platform that transforms AI conversations into governed Knowledge Base updates, Change Requests, Azure DevOps user stories, and test assets, then merges production changes back into source context.",
  tech: ["Next.js", "FastAPI", "LangGraph", "TypeScript", "Python", "Celery", "MongoDB", "Redis", "Azure DevOps"],
  highlights: [
    "12+ production microservices shipped with the team",
    "LangGraph canvas with intent routing, scoring gates and resumable threads",
    "Human-in-the-loop approvals into Azure Boards and Test Plans",
  ],
  flagship: true,
  caseStudy: {
    overview: [
      "This is an enterprise AI workflow automation platform built for regulated, multi-team delivery environments. It is multi-tenant, role-based, audited, and microservices-driven.",
      "Users describe a requirement in an AI Canvas. The agent turns it into a Knowledge Base (KB) for an application or component, or into a Change Request (CR) grounded in that KB. Approved CRs become Azure DevOps user stories and test artifacts. When a story goes live, the change is merged back so the next CR starts from current context.",
    ],
    problem: [
      "Requirement documents were drafted manually, evaluated inconsistently, and repeatedly copied into downstream delivery tools. Critical product context often lived in individual teams rather than in governed systems.",
      "The platform also had to work for many business units with different hierarchies, approvers and templates — without leaking data between tenants.",
    ],
    challenges: [
      {
        title: "Dynamic multi-tenancy",
        detail: "Tenant scoping in every query, a configurable application hierarchy with an optional Category level, and payloads sanitised per tenant.",
      },
      { title: "Duplicate KB race", detail: "Concurrent go-live syncs could create duplicate KBs. Solved with a MongoDB distributed lock using a token and a two-hour expiry." },
      { title: "LLM cost and reliability", detail: "Token-aware routing, a summariser past ~300K characters, and a scoring gate before artifacts move downstream." },
      { title: "Long operations", detail: "Bulk CRs, PDFs and indexing run in Celery with task status for progress instead of blocking requests." },
      { title: "Security (VAPT)", detail: "CORS allowlist, upload content validation, safe download headers and prompt-injection guards." },
      { title: "Conversation resume", detail: "A MongoDB checkpointer stores every thread, with a guard for resuming threads that no longer exist." },
    ],
    architecture: "enterprise-ai-workflow-platform",
    architectureNotes: [
      "One FastAPI gateway hosts all domain routers using Router → Controller → Service → Repository with Beanie ODM.",
      "The canvas agent is a separate LangGraph service the frontend streams from directly.",
      "Domain logic ships as shared pip packages so the gateway, Celery and the Azure services reuse the same rules.",
    ],
    decisions: [
      {
        title: "LangGraph for the canvas",
        detail: "An explicit graph with an intent router makes agent behaviour inspectable. Control tokens (e.g. CR submit) skip the LLM entirely and jump straight to the right node.",
      },
      { title: "Checkpointed threads in MongoDB", detail: "Every conversation can be resumed, and the same database already holds tenant data — one fewer system to operate." },
      { title: "Celery + Beat for anything slow", detail: "CR creation, Azure sync, reminders and indexing leave the request path, and scheduled jobs remind pending approvers." },
      { title: "Shared packages over copy-paste", detail: "Business rules live once and are versioned; services depend on them like any other library." },
      { title: "Scoring as a gate, not a report", detail: "Artifacts are scored 1–10 across 10 dimensions and must clear 5 before they progress." },
    ],
    workflow: {
      steps: [
        { title: "SSO login", detail: "Azure AD SAML, JWT session" },
        { title: "Tenant", detail: "Every query is tenant-scoped" },
        { title: "Dashboard", detail: "Role-based action cards" },
        { title: "Master setup", detail: "Application → Component hierarchy" },
        { title: "KB in Canvas", detail: "Chat to a KB draft" },
        { title: "KB approval", detail: "Automatic or manual" },
        { title: "Raise CR", detail: "Grounded in the KB" },
        { title: "CR approval", detail: "Approvers from the tenant hierarchy" },
        { title: "Azure story", detail: "Created after approval" },
        { title: "Test artifacts", detail: "Scenarios, cases, scripts" },
        { title: "Go-live merge", detail: "CR merged back into the KB" },
      ],
      loopNote: "The next CR always starts from a fresh, merged KB.",
    },
    implementation: [
      {
        title: "Intent-routed agent graph",
        detail:
          "Nodes for path classification, artifact generation and rewriting (Markdown from the BRD template), scoring, CR drafting, test scenarios, test cases, automation scripts, KB saving, follow-up suggestions and thread titles.",
      },
      {
        title: "Approval workflow",
        detail: "Approvers are resolved from the tenant hierarchy; they approve or reject with comments, and a Beat job reminds pending approvers through the communication module.",
      },
      {
        title: "Azure DevOps chain",
        detail: "After approval a user story is created with AI-filled, template-driven fields. A CR can also be attached to an existing story. Test artifacts are pushed to Azure Test Plans; Infosec test cases are kept separate.",
      },
      {
        title: "Closing the loop",
        detail: "A scheduled sync marks a CR live when its go-live task completes, checks merge conflicts against the KB, lets the user or AI resolve each hunk, and the KB creator reviews before the KB goes active.",
      },
      {
        title: "SaaSification",
        detail: "Tenant-aware routing, onboarding flows and configuration management on top of tenant-scoped data isolation.",
      },
      {
        title: "Observability",
        detail: "LangScout tracing for token usage and cost analytics across AI workflows.",
      },
    ],
    security: [
      "Azure AD SAML SSO with JWT-based role-based access control.",
      "Tenant scoping enforced at the query level, with payloads sanitised per tenant.",
      "Audit trail and reporting through a dedicated audit and analytics service.",
      "VAPT remediations: CORS allowlist, upload content validation, safe download headers, prompt-injection and capability-disclosure guards.",
      "Distributed locking so concurrent background jobs cannot corrupt the KB.",
      "Deployed on AWS EKS and S3 with Docker images built through Azure Pipelines across 10+ repositories.",
    ],
    contributions: [
      "Built the AI Canvas with LangGraph and LangChain: streaming responses, reflection agents and persistent thread management.",
      "Developed the knowledge-base and BRD scoring engines using NLP and LLM-based evaluation pipelines.",
      "Implemented General Chat features for market research, user-story generation and prompt synchronisation, and a tenant-scoped Prompt Library with CRUD, versioning, soft delete and seed sync.",
      "Developed across the Next.js frontend, FastAPI backend, MongoDB services, Celery task queues, Azure AD SAML SSO, JWT-based RBAC and custom migration tooling.",
      "Led SaaSification: tenant-scoped data isolation, tenant-aware routing, onboarding flows and configuration management.",
      "Integrated LangScout observability for tracing, token usage and cost analytics.",
    ],
    outcomes: [
      { value: "12+", label: "production microservices shipped with the team in the first 12 months" },
      { value: "60%", label: "less manual BRD drafting time with the AI Canvas" },
      { value: "100+", label: "documents assessed automatically for requirements quality" },
      { value: "10+", label: "repositories deployed through Azure Pipelines" },
    ],
    outcomeNote: "Metrics are intentionally anonymized and represented at a non-sensitive level. Architecture is a team effort; the contributions above are mine.",
    capabilities: [
      { label: "AI Canvas · KB generation & scoring", status: "live" },
      { label: "Change Requests & approval workflow", status: "live" },
      { label: "Azure DevOps user stories & attachments", status: "live" },
      { label: "Test scenarios, cases & automation scripts", status: "live" },
      { label: "Go-live KB merge with conflict resolution", status: "live" },
      { label: "Prompt Library · Audit & Analytics", status: "live" },
    ],
  },
};

const harness: Project = {
  slug: "ai-sdlc-harness",
  title: "AI SDLC Harness",
  tagline: "Governed AI software development",
  category: "Engineering Systems",
  context: "Bajaj Finserv · Organisation-wide initiative",
  role: "Cross-team champion · contributor",
  summary:
    "An engineering harness that governs how AI coding agents work: enterprise instructions, a source-of-truth hierarchy, specialised agents, and verification gates between intent and production.",
  tech: ["GitHub Copilot", "Custom agents", "Path-scoped instructions", "Git hooks", "Testing harness"],
  highlights: [
    "AI execution, human authority",
    "Requirements-to-code traceability by design",
    "Built the team's early-stage testing harness",
  ],
  flagship: true,
  caseStudy: {
    overview: [
      "A coding assistant answers the prompt in front of it. A harness decides what context it must load, which rules it may not break, which agent is allowed to act, and what evidence is required before anything merges.",
      "I was selected as a cross-team champion for the organisation's AI SDLC harness initiative, contributed to the organisation-wide technical harness, and built the early-stage testing-harness capability within my team.",
    ],
    problem: [
      "AI agents write code quickly but without memory of architecture decisions, security posture or team conventions. Each session re-learns the codebase, and output quality depends on whoever wrote the prompt.",
      "Mature SDLC controls — specs, reviews, QA, infosec, release readiness — had to evolve so they still hold when much of the code is generated.",
    ],
    challenges: [
      { title: "Context drift", detail: "Agents must load the same architecture and rules every time, not whatever the developer remembers to paste." },
      { title: "Conflicting guidance", detail: "Org rules, product architecture, specs and code can disagree; the agent needs a deterministic tie-breaker." },
      { title: "Untraceable changes", detail: "Generated code has to point back to the spec, decision or request that justified it." },
      { title: "Adoption", detail: "A harness nobody understands is bypassed. Teams need help troubleshooting and adopting the process." },
    ],
    architecture: "ai-sdlc-harness",
    architectureNotes: [
      "Enterprise-owned instructions, prompts, agents and skills are synchronised into each repository from an approved source; product teams consume them but do not author org rules.",
      "Product documentation — architecture, ADRs, functional and technical specs — is the primary source of truth; the workspace holds independently deployable components.",
    ],
    decisions: [
      {
        title: "Contracts over prompts",
        detail: "Instruction files apply automatically by file path, so the rules travel with the code instead of living in someone's chat history.",
      },
      {
        title: "A fixed authority hierarchy",
        detail: "Org governance → repository architecture → product architecture → engineering overlays → functional specs → technical specs → source code. Overlays can add guidance but never weaken security, privacy, accessibility, testing or observability.",
      },
      { title: "Specialised agents with narrow tools", detail: "Separate agents for spec-driven development, issue analysis, documentation and critique — each easier to trust than one general assistant." },
      { title: "Human authority at the gates", detail: "Agents execute; engineers review and approve. Blocked states are reported honestly instead of faked as complete." },
    ],
    workflow: {
      steps: [
        { title: "Intent", detail: "Customer knowledge, functional spec, technical spec, design library" },
        { title: "Context lock", detail: "Load the governing contracts" },
        { title: "Generate", detail: "Specialised agents implement" },
        { title: "Verify", detail: "Tests, lint, hygiene checks" },
        { title: "Review", detail: "Human approval" },
        { title: "Assurance", detail: "QA, infosec, integration" },
        { title: "Release readiness", detail: "Evidence before release" },
        { title: "Run", detail: "CUG, production, telemetry" },
      ],
      loopNote: "Feedback from production updates the specs and instructions.",
    },
    implementation: [
      {
        title: "Repository-level engineering instructions",
        detail: "Always-on rules for code hygiene, logging discipline, documentation research before planning, and efficient, maintainable abstractions.",
      },
      {
        title: "Spec-driven development agent",
        detail: "Produces requirements, design and task artifacts before implementation so code can be traced back to an agreed spec.",
      },
      { title: "Issue, documentation and critique agents", detail: "Normalise incoming requirements, generate repository documentation, and critique it against the actual codebase." },
      { title: "Governance hooks", detail: "Git hooks keep synchronised governance content consistent across commits, checkouts and merges." },
      {
        title: "Testing harness (team level)",
        detail: "Set up the early-stage testing-harness capability, troubleshot implementation issues, unblocked teammates and helped them adopt the process.",
      },
    ],
    security: [
      "Security, privacy and accessibility requirements are set at the org level and cannot be weakened by product overlays.",
      "Instructions forbid logging secrets or PII and require OWASP-aware code.",
      "Infosec is a named stage in assurance, not an optional review.",
      "Enterprise governance content is read-only for product teams; changes go through the approved source.",
    ],
    contributions: [
      "Selected as a cross-team champion for the organisation's AI SDLC harness initiative, helping shape and advance engineering workflows.",
      "Contributed to developing the organisation-wide technical harness — reusable engineering capabilities and workflows.",
      "Built an early-stage testing-harness capability within the team, troubleshot implementation issues, resolved blockers and supported teammates in adopting the process.",
      "Applied the harness day to day on the enterprise AI workflow platform with path-scoped instructions and specialised agents.",
    ],
    outcomes: [],
    outcomeNote: "This is an organisation-level initiative with many contributors. I have not published quantitative outcomes for it.",
  },
};

const designToCode: Project = {
  slug: "design-to-code",
  title: "AI-Assisted Design-to-Code Pipeline",
  tagline: "Figma design system in, tested component library out",
  category: "Developer Infrastructure",
  context: "Bajaj Finserv · Sole owner",
  role: "Owner of the AI-enabled UI component library",
  summary:
    "A governed pipeline where agents read the Figma design system through MCP, generate token-driven components bottom-up, prove them with Storybook, tests and parity checks, and release them only on generated evidence.",
  tech: ["Figma MCP", "GitHub Copilot", "Angular", "Stencil", "Storybook", "Playwright", "axe", "Azure Artifacts"],
  highlights: ["~157 components with stories and tests", "12 evidence-backed releases", "Angular and React via Stencil (in migration)"],
  caseStudy: {
    overview: [
      "Product teams were rebuilding the same buttons, tables and cards. This pipeline turns the Figma design system into a versioned, tested component library that products install as a package.",
      "The question behind it: can AI turn a design system into production code reliably, with enterprise governance — and not as a demo?",
    ],
    problem: [
      "Visual drift between products, duplicate effort with no single source of truth, and weeks between a design and code — with no way to prove the code matched the design.",
    ],
    challenges: [
      { title: "Fake primitives", detail: "Generated cards duplicated markup. Detection rules now force parents to reuse real primitives." },
      { title: "Visual-only controls", detail: "Inputs were left out of generated components. A runtime contract classifies every Figma property." },
      { title: "Hardcoded values", detail: "Tokens first, literals banned, and a ledger tracks each token." },
      { title: "Release trust", detail: "Evidence files, dual checksums, immutable versions and a tag check." },
      { title: "Tailwind or not", detail: "A written evaluation led to a controlled hybrid backed by tokens." },
    ],
    architecture: "design-to-code",
    architectureNotes: ["Design → AI orchestration → component library → quality and evidence → release → consumers."],
    decisions: [
      { title: "Grounding over screenshots", detail: "Agents read Figma variables and metadata through MCP. Explicit rule: do not invent — record the gap." },
      { title: "Tokens before components", detail: "Primitive, brand, then semantic tokens. Products re-theme by overriding 10 brand variables." },
      { title: "Evidence over \u201ctests passed\u201d", detail: "Gates generate JSON evidence files; releases trust those files, not console output." },
      { title: "Framework-neutral core", detail: "Stencil Web Components with generated Angular and React wrappers, so one codebase can serve both." },
    ],
    workflow: {
      steps: [
        { title: "Design is the source", detail: "Only a Figma Dev Mode URL is accepted" },
        { title: "Agent via Figma MCP", detail: "Dependency graph; block, don't guess" },
        { title: "Tokens first", detail: "Ledger tracks each token" },
        { title: "Generate bottom-up", detail: "Atoms to organisms with a runtime contract" },
        { title: "Storybook, tests, a11y", detail: "axe, Playwright, Figma parity" },
        { title: "Evidence gates", detail: "JSON evidence, two SHA-256 checks" },
        { title: "Release notes agent", detail: "Drafts on version bump; a person approves" },
        { title: "CI/CD to Azure", detail: "Tag must match version; immutable publish" },
        { title: "Product consumption", detail: "npm install, one stylesheet, 10 brand tokens" },
      ],
    },
    implementation: [
      { title: "Specialised agents", detail: "Generation, release notes and Stencil agents, each with a limited tool set." },
      { title: "Instruction contracts", detail: ".instructions.md files apply by file path, encoding guardrails: no pages, no invented variants, no hardcoded values." },
      { title: "Runtime contract", detail: "Typed inputs and outputs plus visibility toggles derived from Figma properties." },
      { title: "Quality evidence", detail: "~157 Storybook stories, ~160 specs, axe + Playwright, Figma parity checks, all written as JSON evidence." },
      { title: "Human in the loop", detail: "Design, release and attribution approvals stay with people." },
    ],
    security: [
      "Immutable versions and a tag-must-match-version check in CI.",
      "One verified tarball per release with dual SHA-256 checks.",
      "Accessibility verified with axe in Storybook and Playwright.",
    ],
    contributions: [
      "Took sole ownership of the AI-enabled UI component library intended for horizontal reuse across products.",
      "Designed the agent workflow, instruction contracts and evidence-based release gates described here.",
    ],
    outcomes: [
      { value: "~157", label: "components, each with stories and tests" },
      { value: "12", label: "evidence-backed releases (0.4.5 → 0.5.8)" },
      { value: "10", label: "brand variables theme a whole product" },
      { value: "1", label: "codebase for Angular and React via Stencil (in migration)" },
    ],
    outcomeNote: "Consumed as a package by several products. Time-to-code improvements are still being measured.",
    capabilities: [
      { label: "Angular component library", status: "live" },
      { label: "Evidence-gated releases to Azure Artifacts", status: "live" },
      { label: "Stencil core with Angular & React wrappers", status: "in-migration" },
    ],
  },
};

const fitverse: Project = {
  slug: "fitverse-ai",
  title: "FitVerse AI",
  tagline: "End-to-end AI fitness platform",
  category: "Personal Product",
  context: "Founder · Solo technical build",
  role: "Founder & sole engineer",
  summary:
    "A full-stack fitness platform spanning workouts, nutrition, habit coaching, LLM assistants, push notifications and an expert marketplace behind a gateway-backed REST API.",
  tech: ["React 19", "Node.js", "Express 5", "Groq", "MongoDB", "Mongoose", "Docker Compose"],
  highlights: ["12-domain modular backend", "18 MongoDB schemas", "Recovery-aware AI recommendations"],
  caseStudy: {
    overview: [
      "FitVerse AI brings training, nutrition and coaching into one product, with an LLM assistant that knows the user's history.",
    ],
    problem: [
      "Fitness data is scattered across wearables, food databases and apps, and generic AI advice ignores what the user actually trained yesterday.",
    ],
    challenges: [
      { title: "Many domains, one API", detail: "Workouts, nutrition, habits, notifications and a marketplace needed clear boundaries behind a single gateway." },
      { title: "Context-aware advice", detail: "Recommendations had to respect training history and muscle-group cooldown." },
      { title: "Heterogeneous data", detail: "Wearable, health-platform and food-database payloads arrive in different shapes." },
    ],
    architectureNotes: [
      "React client → gateway-backed REST API → 12 modular backend domains → MongoDB (18 Mongoose schemas), with Groq for LLM features.",
    ],
    decisions: [
      { title: "Modular domains", detail: "Each domain owns its routes, validation and schemas, keeping a growing backend navigable." },
      { title: "Groq for LLM features", detail: "Used for diet plans, workout recommendations and fitness Q&A." },
      { title: "Docker Compose for the stack", detail: "Environment-based secrets, health checks and monorepo scripts for reproducible local runs." },
    ],
    implementation: [
      { title: "Backend platform", detail: "JWT authentication, request validation, centralised error handling and rate limiting." },
      { title: "AI assistant", detail: "Recovery-aware logic based on training history and muscle-group cooldown." },
      {
        title: "Integrations",
        detail: "Swiggy, Firebase Cloud Messaging, Open Food Facts, Google Fit, Apple Health and smartwatch payload ingestion.",
      },
      { title: "Client", detail: "Authenticated React user journeys across the product." },
    ],
    security: ["JWT authentication and request validation", "Rate limiting and centralised error handling", "Environment-based secrets management"],
    contributions: ["Founded the product and built it end to end as the solo technical founder."],
    outcomes: [
      { value: "12", label: "backend domains" },
      { value: "18", label: "MongoDB / Mongoose schemas" },
      { value: "6", label: "external integrations" },
    ],
  },
};

const rag: Project = {
  slug: "rag-knowledge-assistant",
  title: "RAG Knowledge Assistant",
  tagline: "Document-grounded question answering",
  category: "Applied AI",
  context: "Personal project",
  role: "Sole engineer",
  summary: "A retrieval-augmented Q&A system: scrape, chunk, embed and index documents in FAISS, then answer with an LLM grounded in the retrieved context.",
  tech: ["LangChain", "OpenAI", "FAISS", "Ollama", "LangSmith"],
  highlights: ["End-to-end ingestion pipeline", "Vector search with FAISS", "Traced with LangSmith"],
  caseStudy: {
    overview: ["A compact, complete RAG pipeline built to understand every stage from ingestion to grounded answers."],
    problem: ["LLMs answer confidently without access to your documents. Retrieval grounds answers in source material."],
    challenges: [
      { title: "Chunking", detail: "Splitting documents so retrieved context is relevant and fits the model's window." },
      { title: "Observability", detail: "Seeing which chunks were retrieved and why an answer was produced." },
    ],
    architectureNotes: ["Scraper → chunker → OpenAI embeddings → FAISS index → retriever → LLM (OpenAI or local via Ollama), traced in LangSmith."],
    decisions: [
      { title: "FAISS", detail: "Fast local vector search with no external service to run." },
      { title: "OpenAI or Ollama", detail: "Hosted and local model options behind the same LangChain interfaces." },
    ],
    implementation: [
      { title: "Ingestion", detail: "Web scraping, chunking and embedding generation." },
      { title: "Retrieval", detail: "Vector indexing and semantic search with FAISS." },
      { title: "Tracing", detail: "LangSmith traces for each retrieval and generation step." },
    ],
    security: ["API keys supplied through environment configuration."],
    contributions: ["Designed and built the full pipeline."],
    outcomes: [],
  },
};

const translation: Project = {
  slug: "llm-translation",
  title: "LLM Translation App",
  tagline: "Multilingual translation pipeline",
  category: "Applied AI",
  context: "Personal project",
  role: "Sole engineer",
  summary: "A modular translation pipeline served through LangServe with prompt templates, structured output parsing and an interactive Streamlit UI.",
  tech: ["LangChain", "Groq", "FastAPI", "LangServe", "Streamlit"],
  highlights: ["Prompt-templated chains", "Served as an API with LangServe", "Streamlit front end"],
  caseStudy: {
    overview: ["A small, API-first LLM application that separates prompt logic, serving and UI."],
    problem: ["Translation chains are easy to prototype in a notebook and harder to expose as a reusable service."],
    challenges: [{ title: "Reliable output", detail: "Structured output parsing keeps responses machine-readable." }],
    architectureNotes: ["Streamlit UI → FastAPI + LangServe endpoint → LangChain prompt template → Groq model → output parser."],
    decisions: [
      { title: "LangServe on FastAPI", detail: "Exposes the chain as a standard API without hand-written endpoints." },
      { title: "Groq", detail: "Low-latency inference for an interactive UI." },
    ],
    implementation: [
      { title: "Prompt orchestration", detail: "Prompt templates parameterised by target language." },
      { title: "Serving", detail: "LangServe routes on FastAPI." },
      { title: "Interface", detail: "Streamlit app for interactive use." },
    ],
    security: ["API keys supplied through environment configuration."],
    contributions: ["Designed and built the pipeline, API and UI."],
    outcomes: [],
  },
};

export const projects: Project[] = [enterpriseWorkflowPlatform, harness, designToCode, fitverse, rag, translation];

/**
 * Finds a project by its URL slug.
 * @param slug - Route slug.
 * @returns The project, or undefined when not found.
 */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
