export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "languages",
    items: ["Python", "C++", "C", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "backend & web",
    items: ["FastAPI", "Node.js", "Express.js", "React", "Next.js"],
  },
  {
    label: "ai / ml",
    items: [
      "LangGraph",
      "LangChain",
      "RAG",
      "LightGBM",
      "XGBoost",
      "CatBoost",
      "scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    label: "data & infra",
    items: ["PostgreSQL", "MongoDB", "Redis", "Qdrant", "Supabase", "Docker", "AWS", "Git"],
  },
  {
    label: "fundamentals",
    items: ["DSA", "OOP", "Operating Systems", "DBMS", "Computer Networks"],
  },
];

export const codingStats = [
  { value: "400+", label: "LeetCode" },
  { value: "170+", label: "GeeksforGeeks" },
];
