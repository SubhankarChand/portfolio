export const PROFICIENCY_LEVELS = {
  STRONG: "Strong working knowledge",
  PRACTICAL: "Practical experience",
  LEARNING: "Currently learning",
};

export const skillsCategories = [
  {
    id: "generative-ai",
    title: "Generative AI",
    iconKey: "brain",
    skills: [
      { name: "LLMs", level: PROFICIENCY_LEVELS.STRONG },
      { name: "RAG", level: PROFICIENCY_LEVELS.STRONG },
      { name: "LangChain", level: PROFICIENCY_LEVELS.STRONG },
      { name: "Prompt Engineering", level: PROFICIENCY_LEVELS.STRONG },
      { name: "FAISS", level: PROFICIENCY_LEVELS.PRACTICAL },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    iconKey: "chart",
    skills: [
      { name: "Scikit-learn", level: PROFICIENCY_LEVELS.STRONG },
      { name: "OpenCV", level: PROFICIENCY_LEVELS.PRACTICAL },
      { name: "YOLOv8", level: PROFICIENCY_LEVELS.PRACTICAL },
      { name: "OpenVINO", level: PROFICIENCY_LEVELS.PRACTICAL },
      { name: "TensorFlow", level: PROFICIENCY_LEVELS.LEARNING },
    ],
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    iconKey: "server",
    skills: [
      { name: "Python", level: PROFICIENCY_LEVELS.STRONG },
      { name: "Flask", level: PROFICIENCY_LEVELS.STRONG },
      { name: "REST APIs", level: PROFICIENCY_LEVELS.STRONG },
      { name: "FastAPI", level: PROFICIENCY_LEVELS.PRACTICAL },
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    iconKey: "database",
    skills: [
      { name: "SQL", level: PROFICIENCY_LEVELS.STRONG },
      { name: "MySQL", level: PROFICIENCY_LEVELS.STRONG },
      { name: "Pandas", level: PROFICIENCY_LEVELS.STRONG },
      { name: "Data Cleaning", level: PROFICIENCY_LEVELS.STRONG },
      { name: "ETL", level: PROFICIENCY_LEVELS.PRACTICAL },
    ],
  },
  {
    id: "tools-deployment",
    title: "Tools & Deployment",
    iconKey: "wrench",
    skills: [
      { name: "Git", level: PROFICIENCY_LEVELS.STRONG },
      { name: "VS Code", level: PROFICIENCY_LEVELS.STRONG },
      { name: "Docker", level: PROFICIENCY_LEVELS.PRACTICAL },
    ],
  },
];
