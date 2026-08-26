export interface Project {
  name: string;
  category: string;
  summary: string;
  problem: string;
  build: string;
  result?: string;
  stack: string[];
  link?: string;
  github?: string;
  /** Renders through the dark FeaturedProject panel */
  featured?: boolean;
  /** One-sentence editorial statement for the featured panel */
  statement?: string;
}

export const projects: Project[] = [
  {
    name: "Vritti",
    category: "Insurance infrastructure",
    summary:
      "A live claims pipeline that scores environmental risk in real time — not from a spreadsheet, from five live data streams and a trained model.",
    problem:
      "Claims workflows need live environmental risk signals from multiple external sources.",
    build:
      "Event-driven pipeline across 5 real-time environmental APIs, plus an XGBoost risk model trained on 10,000+ synthetic gig-worker profiles.",
    result: "Ranked 78 of 4,000+ teams at Guidewire DEVTrails 2026.",
    stack: ["Node.js", "FastAPI", "PostgreSQL", "LangGraph", "n8n", "XGBoost"],
    github: "https://github.com/YuvrajZende/DEVTrails-Vritti",
    link: "https://github.com/YuvrajZende/DEVTrails-Vritti",
  },
  {
    name: "EcoSentinel AI",
    category: "Civic tech",
    summary:
      "Citizens report environmental issues. AI figures out what it is, who should handle it, and routes it there — no human in the loop.",
    problem:
      "Environmental reports from citizens reach the wrong desk, or none at all.",
    build:
      "Photo, video, and voice reports are auto-classified by AI and routed to the responsible authority, built on ServiceNow.",
    result: "Top 50 of 300+ teams, ServiceNow × Deloitte Hackathon 2026.",
    stack: ["ServiceNow", "AI Classification", "Computer Vision"],
  },
  {
    name: "Asteroid AI",
    category: "LLM infrastructure",
    summary:
      "Your LLM provider goes down. Your app doesn’t. Automatic failover across four providers with a caching layer that killed 72% of duplicate calls.",
    problem:
      "LLM apps break when a single provider fails, and duplicate calls burn cost.",
    build:
      "Production backend routing across 4 LLM providers with automatic failover, fronted by a Redis caching layer.",
    result: "Cached responses in under 10ms; duplicate API calls cut by 72%.",
    stack: ["Next.js", "Supabase", "Clerk", "Redis", "Tailwind CSS"],
    featured: true,
    statement: "Your LLM provider goes down. Your app doesn’t.",
    github: "https://github.com/YuvrajZende/Asteroid",
    link: "https://asteroid-chi.vercel.app/",
  },
  {
    name: "Embex",
    category: "Developer tooling",
    summary:
      "Semantic search that runs locally, indexes once, and doesn’t re-embed files it already knows about.",
    problem:
      "Semantic search over large local codebases is slow and recomputes embeddings it already has.",
    build:
      "Local-first semantic search on ChromaDB with SQLite snapshot versioning and incremental indexing.",
    result:
      "Sub-second retrieval past 10,000+ lines; redundant embedding computation cut by 79%.",
    stack: ["Python", "ChromaDB", "SQLite", "Sentence Transformers"],
    github: "https://github.com/YuvrajZende/embex",
    link: "https://yuvrajzende.github.io/embex/",
  },
  {
    name: "Multi-Agent Code Generation Platform",
    category: "Agentic workflows",
    summary:
      "Describe what you want in plain English. A planner, architect, and coder agent turn it into a structured, multi-file project.",
    problem:
      "Turning natural-language requirements into structured multi-file projects is repetitive manual scaffolding.",
    build:
      "Stateful LangGraph workflow with Planner, Architect, and Coder agents producing structured projects from plain requirements.",
    result: "Manual scaffolding effort cut by 50-60%.",
    stack: ["Python", "LangGraph", "Pydantic", "Groq API"],
    featured: true,
    statement: "Describe the project. Three agents build it.",
    github: "https://github.com/YuvrajZende/Coding-Agent-with-LangGraph",
    link: "https://github.com/YuvrajZende/Coding-Agent-with-LangGraph",
  },
];
