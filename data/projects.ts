export interface Metric {
  value: string;
  label: string;
}

export type Preview =
  | { kind: "image"; src: string; alt: string }
  | { kind: "terminal"; title: string; command: string; lines: [string, string][] };

export interface Project {
  name: string;
  preview: Preview;
  tagline: string;
  date: string;
  metrics: Metric[];
  /** Wrap key phrases in **double asterisks** to highlight them. */
  bullets: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface MoreProject {
  name: string;
  tagline: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    name: "Agentic Real-Time DAST",
    preview: {
      kind: "image",
      src: "/images/dast-preview.webp",
      alt: "Security Command Center showing verified critical findings for price tampering and duplicate refunds",
    },
    tagline:
      "An AI security tester that attacks a B2B travel platform's APIs after every deploy.",
    date: "Nov 2026",
    metrics: [
      { value: "5/5", label: "planted flaws found" },
      { value: "0", label: "false positives" },
      { value: "50s", label: "to first finding" },
    ],
    bullets: [
      "**10-stage LangGraph multi-agent pipeline**: crawls as each user role with Playwright, flags **zombie and shadow endpoints** from 30 days of traffic logs, and plans attacks with a guardrailed LLM.",
      "Catches cross-tenant booking reads, double refunds and price tampering.",
      "Safe on live systems: a single gateway enforces scope, test accounts, human approval and a **5 req/s cap**, and every hit is re-proven on fresh data.",
    ],
    stack: ["Python", "LangGraph", "FastAPI", "Playwright", "Groq", "Next.js", "SQLAlchemy"],
    githubUrl: "https://github.com/aryangoel984/Agentic_Real_Time_DAST",
  },
  {
    name: "CareerSim",
    preview: {
      kind: "image",
      src: "/images/careersim-preview.png",
      alt: "CareerSim AI landing page with a simulated engineering mission",
    },
    tagline:
      "A full-stack AI career simulator where LLM personas assign, review and grade real engineering work.",
    date: "Jun 2026",
    metrics: [
      { value: "17", label: "REST endpoints" },
      { value: "4", label: "LLM personas" },
      { value: "160K", label: "char context budget" },
    ],
    bullets: [
      "**Supabase JWT auth** with server-side validation and silent token refresh, plus 4 role-prompted personas **streaming over chunked HTTP**.",
      "**GitHub review pipeline** that fits a repo into a 160K-character context and returns a schema-validated review that feeds skills and reports.",
      "Hardened LLM output: **brace-matching JSON extraction**, truncation repair, Pydantic validation and split-tag stream filtering.",
    ],
    stack: ["Next.js", "FastAPI", "Supabase", "Groq", "PostgreSQL"],
    githubUrl: "https://github.com/aryangoel984/Career-Sim_v2",
    liveUrl: "https://career-sim-v2.vercel.app/",
  },
  {
    name: "Mule Account Detection",
    preview: {
      kind: "terminal",
      title: "mule-detection — train",
      command: "python train.py --ensemble lgbm,xgb,cat --cv 10",
      lines: [
        ["data", "400M+ transactions · chunked, vectorized"],
        ["features", "70+ behavioural signals"],
        ["runtime", "12h+ → 40m"],
        ["cv", "10-fold stratified"],
        ["ablation", "rules → percentile signals  +0.069 F1"],
        ["result", "AUC-ROC 0.996 · F1 0.833"],
      ],
    },
    tagline:
      "A mule-account detector over 400M+ bank transactions. Top 12 nationally at RBIH × IIT Delhi.",
    date: "Apr 2026",
    metrics: [
      { value: "0.996", label: "AUC-ROC" },
      { value: "400M+", label: "transactions" },
      { value: "12h→40m", label: "runtime" },
    ],
    bullets: [
      "Vectorized, chunked aggregations cut feature runtime from **12+ hours to 40 minutes**.",
      "**70+ behavioural features** feeding a LightGBM + XGBoost + CatBoost ensemble with 10-fold stratified CV: **F1 0.833** on the private leaderboard.",
      "Replaced 7 hand-written rules with continuous percentile signals (**+0.069 F1**) and pruned noisy labels via out-of-fold screening.",
    ],
    stack: ["Python", "LightGBM", "XGBoost", "CatBoost", "Pandas", "scikit-learn"],
    githubUrl: "https://github.com/aryangoel984/AML_Mule-Detection-System",
  },
  {
    name: "GovInsight AI",
    preview: {
      kind: "image",
      src: "/images/govinsight-preview.webp",
      alt: "GovInsight AI dashboard of Aadhaar enrolment and biometric backlog by district",
    },
    tagline:
      "A government analytics platform that surfaces child biometric backlogs and migration pressure from Aadhaar data.",
    date: "Jan 2026",
    metrics: [
      { value: "4.9M", label: "records analyzed" },
      { value: "4", label: "SQL agents" },
      { value: "5×", label: "self-correction" },
    ],
    bullets: [
      "Pandas ingestion pipeline with cleaning, **chunked bulk loads** and **PostgreSQL materialized views** for fast dashboard queries.",
      "**4-agent text-to-SQL chatbot** that feeds SQL errors back and retries up to 5 times.",
      "District-level dashboards plus a **van-allocation simulator** for service planning.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL (Neon)", "LangChain", "Groq"],
    githubUrl: "https://github.com/aryangoel984/GovInsightAI",
  },
];

export const moreProjects: MoreProject[] = [
  {
    name: "Global Catalog Registry (ONDC)",
    tagline: "Unified catalog registry for ONDC. 1st place at DebugOn.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Redis"],
    githubUrl: "https://github.com/aryangoel984/Global-Catalog-Registry-for-ONDC",
  },
  {
    name: "FraudGuard",
    tagline: "Real-time fraud detection with a hybrid rules + ML engine. 2nd place at Execute 4.0.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "scikit-learn"],
    githubUrl: "https://github.com/aryangoel984/fraudguard",
    liveUrl: "https://fraudguard-pearl.vercel.app/",
  },
  {
    name: "MegaMart",
    tagline: "E-commerce with pgvector semantic search and an LLM shopping assistant.",
    stack: ["Next.js", "Node.js", "FastAPI", "pgvector"],
    githubUrl: "https://github.com/aryangoel984/MegaMart",
    liveUrl: "https://mega-mart-one.vercel.app/",
  },
];
