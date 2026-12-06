export interface Principle {
  title: string;
  detail: string;
  /** A concrete instance from my own work that backs the principle. */
  evidence: string;
}

export const principles: Principle[] = [
  {
    title: "Build systems, not just features.",
    detail: "A feature ships once. A system keeps shipping features — so I invest in the layers that make the next ten changes cheaper.",
    evidence: "The enterprise workflow platform keeps domain logic in shared Python packages reused by the gateway, Celery workers and Azure services.",
  },
  {
    title: "Make AI reliable through engineering, not prompts alone.",
    detail: "Routing, scoring gates, checkpoints and evidence turn a probabilistic model into a dependable component.",
    evidence: "The canvas scores every artifact across 10 dimensions and gates at 5 before it moves downstream.",
  },
  {
    title: "Design for scale, maintainability and observability.",
    detail: "Long work goes async, every thread is resumable, and every LLM call is traceable with its token cost.",
    evidence: "Celery runs bulk CRs, PDFs and indexing; LangScout traces token usage and cost across AI workflows.",
  },
  {
    title: "Automate repetitive engineering workflows.",
    detail: "If a step needs a human to remember it, it should be a job, a gate or an agent with a narrow contract.",
    evidence: "Approved CRs become Azure DevOps user stories and test artifacts without manual re-entry.",
  },
  {
    title: "Treat security and quality as architectural requirements.",
    detail: "Tenant isolation, upload validation and prompt-injection guards belong in the design, not in a final audit.",
    evidence: "VAPT hardening in production: CORS allowlists, upload validation, safe download headers, prompt-injection guards.",
  },
  {
    title: "Prefer measurable outcomes over technical hype.",
    detail: "I trust evidence files, traces and numbers I can reproduce — and I say so when a number is not yet proven.",
    evidence: "Component releases are gated by generated JSON evidence and dual SHA-256 checks, not by \u201ctests passed\u201d.",
  },
];
