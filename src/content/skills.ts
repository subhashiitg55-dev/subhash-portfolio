export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

/** Technologies listed on the resume or in project materials only. */
export const skillGroups: SkillGroup[] = [
  {
    title: "AI Engineering",
    description: "Agent graphs, retrieval and LLM evaluation",
    items: [
      "LangGraph",
      "LangChain",
      "RAG",
      "LLM orchestration",
      "Agentic workflows",
      "Prompt engineering",
      "Azure OpenAI",
      "OpenAI",
      "Groq",
      "Ollama",
      "LangSmith",
      "FAISS",
      "NLP",
    ],
  },
  {
    title: "Backend & APIs",
    description: "Services, queues and access control",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Celery", "Redis", "WebSockets", "JWT", "RBAC"],
  },
  {
    title: "Frontend",
    description: "Product UI and reusable component systems",
    items: ["Next.js", "React", "Tailwind CSS", "Radix UI", "Stencil Web Components", "Storybook", "Streamlit"],
  },
  {
    title: "Data & Infrastructure",
    description: "Persistence, containers and delivery",
    items: [
      "MongoDB",
      "Beanie ODM",
      "Mongoose",
      "Docker",
      "Kubernetes",
      "AWS (EKS, S3, EC2)",
      "Azure Pipelines",
      "Azure AD SSO",
      "CI/CD",
      "Git",
    ],
  },
  {
    title: "Languages",
    description: "Daily drivers",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Bash"],
  },
  {
    title: "Quality & Tooling",
    description: "Verification and developer workflow",
    items: ["Playwright", "axe", "Swagger / OpenAPI", "Postman", "Figma", "LangServe", "LangScout"],
  },
];
