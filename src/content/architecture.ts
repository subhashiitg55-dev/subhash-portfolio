export type ArchitectureId = "enterprise-ai-workflow-platform" | "ai-sdlc-harness" | "design-to-code";

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  details: string;
  tech?: string[];
  /** External systems are drawn with a dashed outline. */
  external?: boolean;
  status?: "in-migration";
}

export interface ArchLayer {
  label: string;
  nodes: ArchNode[];
}

export interface ArchEdge {
  from: string;
  to: string;
}

export interface Architecture {
  id: ArchitectureId;
  title: string;
  summary: string;
  /** Where the diagram comes from, shown under the explorer for transparency. */
  source: string;
  projectSlug: string;
  layers: ArchLayer[];
  edges: ArchEdge[];
}

const enterpriseWorkflowPlatform: Architecture = {
  id: "enterprise-ai-workflow-platform",
  title: "Enterprise AI Workflow Automation Platform",
  summary:
    "Layered microservices around one gateway. Domain logic lives in shared pip packages so the backend, Celery and Azure services reuse it.",
  source: "Simplified from an enterprise internal platform walkthrough. Service names are generalized; no internal endpoints shown.",
  projectSlug: "enterprise-ai-workflow-platform",
  layers: [
    {
      label: "Client",
      nodes: [
        {
          id: "frontend",
          label: "Next.js Frontend",
          sublabel: "App Router · streaming AI canvas",
          details:
            "Role-based dashboards, master setup for the application hierarchy, and the AI Canvas that streams agent output directly from the LangGraph service.",
          tech: ["Next.js", "TypeScript", "Tailwind CSS"],
        },
      ],
    },
    {
      label: "Gateway & agent",
      nodes: [
        {
          id: "gateway",
          label: "FastAPI Gateway",
          sublabel: "All domain routers",
          details:
            "Router → Controller → Service → Repository (Beanie ODM). Azure AD SAML SSO, JWT-based RBAC and tenant scoping applied on every query.",
          tech: ["FastAPI", "Beanie ODM", "JWT", "SAML"],
        },
        {
          id: "canvas",
          label: "LangGraph Agent",
          sublabel: "Canvas service · intent router",
          details:
            "An intent router picks the node to run: generate or rewrite artifacts, score them (gate at 5/10), raise CRs, or produce test artifacts. A summariser keeps threads inside the context window past ~300K characters.",
          tech: ["LangGraph", "LangChain", "TypeScript"],
        },
      ],
    },
    {
      label: "Shared & async",
      nodes: [
        {
          id: "shared",
          label: "Shared Python Packages",
          sublabel: "Domain logic as pip packages",
          details:
            "Models, repositories and domain services packaged once and installed by the gateway, Celery workers and the Azure Board service — one source of truth for business rules.",
          tech: ["Python", "pip"],
        },
        {
          id: "celery",
          label: "Celery Worker + Beat",
          sublabel: "CR creation · Azure sync · reminders · indexing",
          details:
            "Long operations (bulk CRs, PDFs, indexing) run asynchronously with task status for progress. Beat schedules approver reminders and story-status sync.",
          tech: ["Celery", "Redis"],
        },
      ],
    },
    {
      label: "Services",
      nodes: [
        {
          id: "azure-board",
          label: "Azure Board Integration",
          sublabel: "Work items · attachments",
          details:
            "Creates user stories after CR approval with AI-filled, template-driven fields; can also attach a CR to an existing story.",
        },
        {
          id: "test-assist",
          label: "Test Assist",
          sublabel: "Scenarios · cases · scripts",
          details: "Stores generated test scenarios, test cases and automation scripts and pushes them to Azure Test Plans.",
        },
        {
          id: "prompt-library",
          label: "Prompt Library",
          sublabel: "Tenant-scoped prompts",
          details: "Prompt CRUD with versioning, soft delete and seed synchronisation per tenant.",
        },
        {
          id: "audit",
          label: "Audit & Analytics",
          sublabel: "Audit trail · reports",
          details: "Records user and approval activity and powers reporting such as approval audits.",
        },
      ],
    },
    {
      label: "Data & external",
      nodes: [
        {
          id: "mongodb",
          label: "MongoDB",
          sublabel: "Documents · checkpoints · locks",
          details:
            "Primary store for tenant data, LangGraph thread checkpoints (resume any conversation) and a distributed lock that prevents duplicate KB creation.",
          tech: ["MongoDB"],
        },
        {
          id: "redis",
          label: "Redis",
          sublabel: "Queues",
          details: "Backs the asynchronous task queues used by Celery.",
          tech: ["Redis"],
        },
        {
          id: "azure-openai",
          label: "Azure OpenAI",
          sublabel: "LLM provider",
          details: "Model provider for the canvas agent.",
          external: true,
        },
        {
          id: "azure-devops",
          label: "Azure DevOps",
          sublabel: "Boards · Test Plans",
          details: "System of record for user stories, go-live tasks and test plans.",
          external: true,
        },
      ],
    },
  ],
  edges: [
    { from: "frontend", to: "gateway" },
    { from: "frontend", to: "canvas" },
    { from: "gateway", to: "shared" },
    { from: "gateway", to: "celery" },
    { from: "canvas", to: "mongodb" },
    { from: "canvas", to: "azure-openai" },
    { from: "celery", to: "shared" },
    { from: "celery", to: "azure-board" },
    { from: "gateway", to: "test-assist" },
    { from: "gateway", to: "prompt-library" },
    { from: "gateway", to: "audit" },
    { from: "shared", to: "mongodb" },
    { from: "celery", to: "redis" },
    { from: "azure-board", to: "azure-devops" },
    { from: "test-assist", to: "azure-devops" },
  ],
};

const harness: Architecture = {
  id: "ai-sdlc-harness",
  title: "AI SDLC Harness",
  summary:
    "AI execution, human authority. Intent becomes an engineering contract, agents work inside it, and nothing ships without evidence.",
  source: "Conceptual model from the organisation's AI-native SDLC operating model and repository agent guide. Internal names omitted.",
  projectSlug: "ai-sdlc-harness",
  layers: [
    {
      label: "Intent",
      nodes: [
        {
          id: "intent",
          label: "Product Intent",
          sublabel: "Customer knowledge · specs · design library",
          details:
            "Functional specifications own user-facing behaviour, technical specifications own implementation design, and the design library owns the UI vocabulary.",
        },
      ],
    },
    {
      label: "Contract",
      nodes: [
        {
          id: "governance",
          label: "Enterprise Governance",
          sublabel: "Instructions · prompts · agents · skills",
          details:
            "Org-level instructions are synchronised into each repository from an approved source. Product overlays may add guidance but never weaken security, privacy, accessibility, testing or observability rules.",
        },
        {
          id: "product-docs",
          label: "Product Source of Truth",
          sublabel: "Architecture · ADRs · specs · runbooks",
          details:
            "A fixed authority hierarchy decides which document wins when sources overlap; code must stay traceable to a spec, an architecture decision or an approved request.",
        },
      ],
    },
    {
      label: "Engineering factory",
      nodes: [
        {
          id: "context-lock",
          label: "Context Lock",
          sublabel: "Load the right contract",
          details: "Path-scoped instruction files apply automatically to the files an agent touches, so context is deterministic instead of remembered.",
        },
        {
          id: "generate",
          label: "Generate",
          sublabel: "Specialised agents",
          details:
            "Narrow agents with limited tools — spec-driven development, issue analysis, documentation, critique — rather than one general assistant.",
        },
        {
          id: "verify",
          label: "Verify",
          sublabel: "Tests · lint · hygiene",
          details: "Automated checks and the testing harness run before review; agents report blocked states instead of faking completion.",
        },
        {
          id: "review",
          label: "Review",
          sublabel: "Human authority",
          details: "Engineers approve. AI executes, people stay accountable for what merges.",
        },
      ],
    },
    {
      label: "Assurance & release",
      nodes: [
        {
          id: "assurance",
          label: "QA · Infosec · Integration",
          sublabel: "Quality gates",
          details: "Security, integration and quality checks are part of the path, not an afterthought.",
        },
        {
          id: "evidence",
          label: "Evidence & Release Readiness",
          sublabel: "Proof, not claims",
          details: "Releases are justified by generated evidence that reviewers can inspect.",
        },
      ],
    },
    {
      label: "Run & learn",
      nodes: [
        {
          id: "run",
          label: "CUG → Production",
          sublabel: "Controlled rollout",
          details: "Changes reach a closed user group before production.",
        },
        {
          id: "telemetry",
          label: "Telemetry & Feedback",
          sublabel: "Close the loop",
          details: "Production signals flow back into specs and instructions so the harness improves with every cycle.",
        },
      ],
    },
  ],
  edges: [
    { from: "intent", to: "governance" },
    { from: "intent", to: "product-docs" },
    { from: "governance", to: "context-lock" },
    { from: "product-docs", to: "context-lock" },
    { from: "context-lock", to: "generate" },
    { from: "generate", to: "verify" },
    { from: "verify", to: "review" },
    { from: "review", to: "assurance" },
    { from: "assurance", to: "evidence" },
    { from: "evidence", to: "run" },
    { from: "run", to: "telemetry" },
  ],
};

const designToCode: Architecture = {
  id: "design-to-code",
  title: "Design-to-Code Pipeline",
  summary: "Six layers from Figma to products. The design system goes in; a versioned, tested component library comes out.",
  source: "From the AI-Assisted Design-to-Code Pipeline presentation. Package and product names omitted.",
  projectSlug: "design-to-code",
  layers: [
    {
      label: "Design",
      nodes: [
        {
          id: "figma",
          label: "Figma Design System",
          sublabel: "Source of truth",
          details: "Designer and Head of Product approve. The agent only accepts a Figma Dev Mode URL — no source, no code.",
          tech: ["Figma"],
        },
      ],
    },
    {
      label: "AI orchestration",
      nodes: [
        {
          id: "orchestration",
          label: "Agent Orchestration",
          sublabel: "VS Code · Copilot · Figma MCP",
          details:
            "Agents read variables, context and metadata through Figma MCP, build a dependency graph, and block instead of guessing. Instruction contracts apply by file path.",
          tech: ["GitHub Copilot", "Figma MCP"],
        },
      ],
    },
    {
      label: "Component library",
      nodes: [
        {
          id: "tokens",
          label: "Design Tokens",
          sublabel: "Primitive → brand → semantic",
          details: "Tokens first. No hex values, no fallbacks; a ledger tracks every token.",
        },
        {
          id: "angular-lib",
          label: "Angular Library",
          sublabel: "~157 components",
          details: "Generated bottom-up from atoms to organisms with a runtime contract: typed inputs, outputs and visibility toggles.",
          tech: ["Angular"],
        },
        {
          id: "stencil",
          label: "Stencil Core",
          sublabel: "Web Components + wrappers",
          details: "Framework-neutral Web Components with generated Angular and React wrappers. Currently in migration (0.1.x).",
          tech: ["Stencil"],
          status: "in-migration",
        },
      ],
    },
    {
      label: "Quality & evidence",
      nodes: [
        {
          id: "storybook",
          label: "Storybook + a11y",
          sublabel: "~157 stories",
          details: "Every component has stories with accessibility checks.",
          tech: ["Storybook"],
        },
        {
          id: "tests",
          label: "Tests & Parity",
          sublabel: "~160 specs · Playwright + axe",
          details: "Unit tests, Playwright with axe, and Figma parity checks write JSON evidence.",
          tech: ["Playwright", "axe"],
        },
      ],
    },
    {
      label: "Release",
      nodes: [
        {
          id: "gates",
          label: "Evidence Gates",
          sublabel: "release:prepare · dual SHA-256",
          details: "Release preparation writes JSON evidence and verifies two SHA-256 checksums.",
        },
        {
          id: "notes-agent",
          label: "Release Notes Agent",
          sublabel: "Drafts · human approves",
          details: "Triggered by a version bump; diffs, groups and drafts notes. A person approves.",
        },
        {
          id: "registry",
          label: "Azure Artifacts",
          sublabel: "Immutable publish",
          details: "CI checks that the tag matches the version and publishes one verified tarball.",
          external: true,
        },
      ],
    },
    {
      label: "Consumers",
      nodes: [
        {
          id: "consumers",
          label: "Product Teams",
          sublabel: "Angular & React products",
          details: "npm install, one stylesheet, override 10 brand tokens. Products own their business logic.",
        },
      ],
    },
  ],
  edges: [
    { from: "figma", to: "orchestration" },
    { from: "orchestration", to: "tokens" },
    { from: "orchestration", to: "angular-lib" },
    { from: "orchestration", to: "stencil" },
    { from: "tokens", to: "angular-lib" },
    { from: "angular-lib", to: "storybook" },
    { from: "angular-lib", to: "tests" },
    { from: "stencil", to: "tests" },
    { from: "storybook", to: "gates" },
    { from: "tests", to: "gates" },
    { from: "gates", to: "notes-agent" },
    { from: "notes-agent", to: "registry" },
    { from: "registry", to: "consumers" },
  ],
};

export const architectures: Architecture[] = [enterpriseWorkflowPlatform, harness, designToCode];

/**
 * Looks up an architecture by id.
 * @param id - Architecture identifier.
 * @returns The architecture, or undefined when not found.
 */
export function getArchitecture(id: ArchitectureId): Architecture | undefined {
  return architectures.find((a) => a.id === id);
}
