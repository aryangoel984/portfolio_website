export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location?: string;
  /** Wrap key phrases in **double asterisks** to highlight them. */
  bullets: string[];
  techStack: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "AiRo Digital Labs",
    role: "Software Engineering Intern",
    duration: "May 2026 – Jul 2026",
    bullets: [
      "Built a **RAG chatbot backend** (FastAPI, LangGraph) with query classification, intent routing and parallel retrieval across **2 Qdrant stores**.",
      "Redesigned retrieval with **ReAct-based dynamic tool selection**, so the system picks retrieval tools based on query intent.",
      "Re-architected the pipeline with **async execution and SSE streaming** for concurrent requests and faster perceived responses.",
      "Migrated **Azure → AWS** (embeddings 384 → 1024 dims) and deployed on **ECS Fargate, S3 and CloudFront**.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Qdrant",
      "SSE",
      "Docker",
      "AWS ECS Fargate",
      "S3",
      "CloudFront",
    ],
  },
];
