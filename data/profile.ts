export const profile = {
  name: "Tasnim Ali Hussein",
  headline: "AI Engineer | Prompt Engineer | LLM Evaluation & Safety | Full-Stack Developer",
  location: "Amman, Jordan",
  email: "tasneemmaq89@gmail.com",
  phone: "+962 796568391",
  summary:
    "I build reliable AI workflows: I evaluate LLM behavior, design edge-case tests, and improve prompts and scoring so outputs stay accurate, safe, and consistent especially for multilingual content.",
  keywords: [
    "LLM Evaluation",
    "Prompt Engineering",
    "Safety",
    "RAG",
    "Embeddings",
    "Tool-use Testing",
    "Benchmark Design",
    "FastAPI",
    "Next.js"
  ],
  links: {
    github: "https://github.com/engTasneemmaq",
    linkedin: "https://www.linkedin.com/in/tasneem-maqableh/",
    portfolio: "http://localhost:3000"
  },
  skills: [
    "LLM Evaluation & Safety Testing",
    "Benchmark / Edge-Case Design",
    "Prompt Engineering & Refinement",
    "Multimodal Evaluation (text, audio, image, video)",
    "Hallucination Detection & Verification",
    "RAG & Embedding-Based Retrieval",
    "A/B Testing & Automated Scoring",
    "Guideline Compliance & Cultural Accuracy Review",
    "Model Behavior Analysis & Failure Pattern Detection",
    "API Development & Backend Engineering"
  ],
  tech: [
    "Python",
    "JavaScript",
    "TypeScript",
    "FastAPI",
    "Express.js",
    "Next.js",
    "LangChain",
    "HuggingFace",
    "OpenAI API",
    "Pinecone",
    "ChromaDB",
    "Docker",
    "AWS",
    "PostgreSQL",
    "MongoDB",
    "SQL Server",
    "Git",
    "Bash"
  ],
  experience: [
    {
      role: "AI Evaluator",
      company: "Snorkel AI (Terminal Bench)",
      period: "Sep 2024 — Present",
      bullets: [
        "Evaluate deep-reasoning and tool-use tasks; track failures and enforce strict task constraints.",
        "Design edge cases that reveal brittle agent behavior (formatting, tool-use, tie-breakers, safety).",
        "Write and refine rubrics/tests to make scoring deterministic and reproducible."
      ]
    },
    {
      role: "AI Prompt Engineer",
      company: "MenaDevs",
      period: "2024 — Present",
      bullets: [
        "Create and iterate prompts for reasoning, safety, and structured output behaviors.",
        "Build lightweight evaluation workflows using embeddings and retrieval scoring.",
        "Run A/B tests to improve reliability and reduce hallucinations."
      ]
    },
    {
      role: "AI Data Specialist",
      company: "Outlier / Global AI Platforms",
      period: "2023 — Present",
      bullets: [
        "Perform multimodal evaluations: text, audio, image, and video.",
        "Apply safety filtering and Arabic (Levant) cultural/linguistic alignment."
      ]
    },
    {
      role: "Teaching Assistant",
      company: "ASAC / LTUC",
      period: "2022 — 2024",
      bullets: [
        "Supported students in programming, debugging, and full-stack project delivery."
      ]
    },
    {
      role: "Full-Stack Developer",
      company: "Tamatem Games",
      period: "2019 — 2022",
      bullets: [
        "Developed dashboards and backend APIs; improved database performance and internal tooling."
      ]
    }
  ],
  projects: [
    {
      title: "Evaluation Pipeline (Scoring + Verification)",
      year: "2024",
      description:
        "A reproducible evaluation setup for structured outputs: golden sets, rubric scoring, and sanity checks that catch hallucinations.",
      tags: ["Evaluation", "Verification", "Python"],
      href: "https://github.com/engTasneemmaq"
    },
    {
      title: "RAG Retrieval Playground",
      year: "2024",
      description:
        "A simple RAG prototype to compare retrieval strategies, chunking, and grounding quality.",
      tags: ["RAG", "Embeddings", "Next.js"],
      href: "https://github.com/engTasneemmaq"
    }
  ],
  education: [
    {
      title:
        "B.Sc. Communications & Software Engineering — Al-Balqa Applied University"
    }
  ],
  certifications: [
    "IBM Python for AI & Data Science",
    "IBM Introduction to Data Analytics",
    "Oracle Developer",
    "CCNA",
    "JavaScript Full-Stack (LTUC)",
    "TypeScript Certificate (2025)"
  ],
  languages: ["Arabic (Native – Levant)", "English (Fluent)"]
} as const;

export type Profile = typeof profile;
