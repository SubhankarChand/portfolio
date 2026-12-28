export const aboutData = {
  intro: {
    badge: "About Me",
    headline: "Building practical, production-ready AI systems.",
    paragraphs: [
      "I completed my B.Tech in Computer Science & Engineering (AI & ML) at Brainware University, where I built a strong foundation in machine learning, data structures, and software engineering.",
      "I began at Shabd as an AI Data Engineer Intern (Apr 2026 – Sep 2026), working on data cleaning, database design, and structured pipelines. That hands-on foundation led to my transition into a full-time AI Engineer role at Shabd (Oct 2026 – Present).",
      "Today, I focus on designing and deploying real-world AI applications—spanning RAG architectures, AI agents, prompt optimization for model efficiency, database design, and backend API integration.",
    ],
  },
  workAreas: [
    {
      id: "genai-llms",
      title: "Generative AI & LLM Applications",
      description:
        "Designing Retrieval-Augmented Generation (RAG) workflows, context-aware prompting for model efficiency, and grounded LLM applications tailored to real-world use cases.",
      iconKey: "brain",
    },
    {
      id: "agents",
      title: "AI Agents & Workflows",
      description:
        "Building agentic systems that combine reasoning, tool use, and structured outputs to automate multi-step tasks reliably.",
      iconKey: "bot",
    },
    {
      id: "backend-deployment",
      title: "Backend Integration & Deployment",
      description:
        "Developing clean REST APIs with Python, FastAPI, and Flask, containerizing services with Docker, and shipping AI features into production applications.",
      iconKey: "server",
    },
    {
      id: "databases",
      title: "Databases & Data Engineering",
      description:
        "Designing relational and vector-backed data schemas, cleaning messy real-world datasets, and building reliable ETL pipelines for downstream AI models.",
      iconKey: "database",
    },
  ],
  engineeringApproach: [
    {
      step: "01",
      title: "Understand the problem",
      detail:
        "Clarify the user pain point, constraints, latency/cost requirements, and what success looks like before writing code.",
    },
    {
      step: "02",
      title: "Select an appropriate technical approach",
      detail:
        "Choose the simplest reliable architecture—whether deterministic logic, classical ML, RAG, or an agentic workflow.",
    },
    {
      step: "03",
      title: "Build and integrate components",
      detail:
        "Connect data pipelines, databases, prompts/models, and backend APIs cleanly with modular, maintainable code.",
    },
    {
      step: "04",
      title: "Test the system",
      detail:
        "Validate edge cases, retrieval quality, API reliability, and failure modes before releasing.",
    },
    {
      step: "05",
      title: "Deploy and improve it",
      detail:
        "Ship to production, observe real-world behavior, and iterate on accuracy, prompt efficiency, and user experience.",
    },
  ],
  currentlyExploring: [
    {
      topic: "Agentic AI",
      note: "Multi-step tool-calling patterns and reliable agent orchestration.",
    },
    {
      topic: "Production & Advanced RAG",
      note: "Hybrid retrieval, reranking, and context optimization at scale.",
    },
    {
      topic: "LLM Evaluations",
      note: "Systematic metrics for grounding, hallucination checks, and prompt regressions.",
    },
    {
      topic: "AI System Architecture",
      note: "Designing resilient, low-latency, cost-aware AI services.",
    },
    {
      topic: "AI Automation (n8n)",
      note: "Connecting LLMs, APIs, and operational workflows with n8n.",
    },
    {
      topic: "Cloud Deployment & AWS",
      note: "Scalable cloud hosting, container workflows, and MLOps practices.",
    },
  ],
};
