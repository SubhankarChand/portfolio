export const projectsData = [
  {
    slug: "smart-coding-assistant",
    title: "Smart Coding Assistant",
    category: "ai",
    accent: "cyan",
    highlight: "RAG · Google Gemini",
    shortDescription:
      "An AI-powered coding assistant that helps students prepare for coding interviews using Retrieval-Augmented Generation (RAG), Google Gemini, and LangChain.",
    tags: ["Python", "Streamlit", "RAG", "LangChain", "Google Gemini"],
    meta: {
      role: "Solo AI Developer",
      timeline: "2025",
      status: "Live",
    },
    overview:
      "Smart Coding Assistant is an interactive interview-preparation companion built on a Retrieval-Augmented Generation (RAG) pipeline. Instead of generating generic LLM answers, it retrieves relevant curated coding problems, patterns, and explanations from a vector knowledge base and synthesizes step-by-step guidance using Google Gemini.",
    problemStatement:
      "Students preparing for technical interviews often struggle with fragmented resources and generic chatbot responses that hallucinate edge cases, skip time/space complexity analysis, or fail to connect questions to underlying DSA patterns.",
    whyBuilt:
      "Built to provide learners with a focused, grounded AI mentor that explains not only the solution code, but also the intuition, constraints, and algorithmic trade-offs behind common interview problems.",
    architecture: [
      {
        stage: "01",
        title: "Knowledge Ingestion",
        detail: "Curated DSA & interview docs split into semantic chunks",
      },
      {
        stage: "02",
        title: "Embedding & Vector Store",
        detail: "Dense embeddings indexed for fast similarity retrieval",
      },
      {
        stage: "03",
        title: "LangChain RAG Retriever",
        detail: "Top-k relevant context fetched per user query",
      },
      {
        stage: "04",
        title: "Google Gemini Generation",
        detail: "Grounded, structured explanation & code synthesis",
      },
      {
        stage: "05",
        title: "Streamlit UI",
        detail: "Interactive chat interface with real-time responses",
      },
    ],
    technologies: [
      { group: "AI & LLM", items: ["Google Gemini API", "LangChain", "RAG"] },
      { group: "Backend & Logic", items: ["Python", "Vector Embeddings"] },
      { group: "Frontend & Hosting", items: ["Streamlit", "Streamlit Cloud"] },
    ],
    individualContribution: [
      "Designed and implemented the end-to-end RAG pipeline using LangChain and Google Gemini.",
      "Built document chunking and embedding workflows to improve retrieval relevance for coding queries.",
      "Engineered structured system prompts enforcing complexity analysis, edge cases, and clean code formatting.",
      "Developed and deployed the interactive Streamlit web interface to Streamlit Community Cloud.",
    ],
    implementationDetails: [
      "Separated retrieval context from conversation history so follow-up questions remain grounded in the retrieved problem pattern.",
      "Tuned chunk sizes and top-k retrieval parameters to balance context completeness against token latency.",
      "Handled API rate limits and malformed query edge cases gracefully with user-friendly fallback messages.",
    ],
    media: {
      folder: "/projects/smart-coding-assistant",
      videoUrl: "",
      embedUrl: "",
      screenshots: [
        {
          src: "/projects/smart-coding-assistant/screenshot-1.png",
          caption: "Main assistant interface answering a coding interview query with complexity breakdown.",
        },
        {
          src: "/projects/smart-coding-assistant/screenshot-2.png",
          caption: "RAG context retrieval and step-by-step code walkthrough.",
        },
      ],
    },
    challenges: [
      {
        challenge: "Generic or hallucinated algorithmic explanations from base LLM responses.",
        solution:
          "Grounded responses with a LangChain RAG pipeline and strict prompt templates requiring explicit time/space complexity.",
      },
      {
        challenge: "Maintaining coherent multi-turn follow-up questions in Streamlit.",
        solution:
          "Managed session-scoped chat memory alongside fresh context retrieval for each new coding topic.",
      },
    ],
    links: {
      liveDemo: "https://smart-coding-assistant-cucqzselq3p8jngpgun6a3.streamlit.app/",
      github: "https://github.com/SubhankarChand/Smart-Coding-Assistant",
    },
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    category: "ai",
    accent: "violet",
    highlight: "NLP · TF-IDF Scoring",
    shortDescription:
      "An AI-powered Resume Analyzer using NLP to automate resume screening. Features skill gap detection, TF-IDF similarity scoring, and automated PDF report generation.",
    tags: ["Python", "Streamlit", "NLP", "Scikit-Learn"],
    meta: {
      role: "Solo Developer",
      timeline: "2025",
      status: "Live",
    },
    overview:
      "AI Resume Analyzer automates initial resume screening by parsing uploaded resumes, comparing them against target job descriptions using TF-IDF cosine similarity, identifying missing technical skills, and exporting a structured PDF evaluation report.",
    problemStatement:
      "Job seekers and recruiters waste hours manually comparing resumes against job descriptions, often missing key skill gaps or ATS keyword mismatches.",
    whyBuilt:
      "Created to give candidates instant, actionable feedback on how well their resume aligns with a specific role before they apply.",
    architecture: [
      {
        stage: "01",
        title: "PDF & Text Extraction",
        detail: "Extracts raw resume text and normalizes formatting",
      },
      {
        stage: "02",
        title: "NLP Preprocessing",
        detail: "Tokenization, stopword removal, and keyword extraction",
      },
      {
        stage: "03",
        title: "TF-IDF Vectorizer",
        detail: "Scikit-Learn vectorization of resume vs. job description",
      },
      {
        stage: "04",
        title: "Scoring & Gap Engine",
        detail: "Computes cosine match score and missing skill list",
      },
      {
        stage: "05",
        title: "PDF Report & UI",
        detail: "Visual breakdown in Streamlit with downloadable PDF",
      },
    ],
    technologies: [
      { group: "NLP & ML", items: ["Scikit-Learn", "TF-IDF", "Cosine Similarity", "NLP"] },
      { group: "Backend & Processing", items: ["Python", "PDF Parsing", "PDF Generation"] },
      { group: "Frontend & Hosting", items: ["Streamlit", "Streamlit Cloud"] },
    ],
    individualContribution: [
      "Built the NLP text-cleaning and keyword-extraction pipeline for multi-section PDF resumes.",
      "Implemented TF-IDF vectorization and cosine similarity scoring against custom job descriptions.",
      "Designed the skill-gap detection logic and automated downloadable PDF report generator.",
      "Deployed the application on Streamlit Cloud for public access.",
    ],
    implementationDetails: [
      "Normalized domain-specific technical terms (e.g., 'ML', 'Scikit-Learn', 'SQL') before vectorization to avoid false negatives.",
      "Combined quantitative similarity scoring with deterministic skill-set matching for transparent, explainable results.",
      "Generated clean, structured PDF summaries directly in memory without writing temporary server files.",
    ],
    media: {
      folder: "/projects/ai-resume-analyzer",
      videoUrl: "",
      embedUrl: "",
      screenshots: [
        {
          src: "/projects/ai-resume-analyzer/screenshot-1.png",
          caption: "Resume upload and job description match score dashboard.",
        },
        {
          src: "/projects/ai-resume-analyzer/screenshot-2.png",
          caption: "Skill-gap analysis and downloadable PDF report preview.",
        },
      ],
    },
    challenges: [
      {
        challenge: "Inconsistent PDF layouts (multi-column resumes) breaking naive text extraction.",
        solution:
          "Added text normalization and section-agnostic token cleaning so multi-column resumes still score accurately.",
      },
      {
        challenge: "Pure TF-IDF missing exact required hard skills.",
        solution:
          "Paired TF-IDF similarity with explicit skill-dictionary matching to highlight exact missing keywords.",
      },
    ],
    links: {
      liveDemo: "https://resume-analyzer-fqrcvl4aztjwtp8acbz8rf.streamlit.app/",
      github: "https://github.com/SubhankarChand/Resume-Analyzer",
    },
  },
  {
    slug: "forest-fire-prediction",
    title: "Forest Fire Prediction",
    category: "ml",
    accent: "emerald",
    highlight: "90% Accuracy · ML",
    shortDescription:
      "Machine learning pipeline using Random Forest to predict forest fires with 90% accuracy based on meteorological data.",
    tags: ["Python", "Scikit-learn", "Pandas"],
    meta: {
      role: "ML Engineer",
      timeline: "2024",
      status: "Completed",
    },
    overview:
      "A supervised machine learning pipeline trained on meteorological features (temperature, humidity, wind speed, and rainfall) to classify forest fire risk with 90% validation accuracy.",
    problemStatement:
      "Early detection of high-risk wildfire conditions is critical for forest management, yet raw weather readings alone do not clearly indicate nonlinear fire ignition risk.",
    whyBuilt:
      "Built to explore end-to-end tabular ML engineering—from exploratory data analysis and feature engineering to model selection and evaluation.",
    architecture: [
      {
        stage: "01",
        title: "Meteorological Dataset",
        detail: "Temperature, RH, wind, rain, and FWI indicators",
      },
      {
        stage: "02",
        title: "Data Cleaning & EDA",
        detail: "Pandas outlier handling, scaling, and correlation checks",
      },
      {
        stage: "03",
        title: "Feature Engineering",
        detail: "Selected high-signal weather & drought indices",
      },
      {
        stage: "04",
        title: "Random Forest Classifier",
        detail: "Hyperparameter-tuned ensemble training via Scikit-Learn",
      },
      {
        stage: "05",
        title: "Evaluation & Risk Output",
        detail: "90% accuracy with precision/recall & feature importance",
      },
    ],
    technologies: [
      { group: "Machine Learning", items: ["Scikit-learn", "Random Forest"] },
      { group: "Data Engineering", items: ["Python", "Pandas", "NumPy"] },
      { group: "Evaluation", items: ["Confusion Matrix", "Cross-Validation"] },
    ],
    individualContribution: [
      "Performed exploratory data analysis, missing-value imputation, and feature correlation analysis using Pandas.",
      "Benchmarked multiple classification algorithms and tuned Random Forest hyperparameters.",
      "Evaluated model generalization using stratified train/test splits and cross-validation metrics.",
    ],
    implementationDetails: [
      "Handled class imbalance and skewed meteorological distributions during preprocessing.",
      "Extracted feature-importance rankings to confirm alignment with domain fire-weather indices.",
    ],
    media: {
      folder: "/projects/forest-fire-prediction",
      videoUrl: "",
      embedUrl: "https://gamma.app/embed/8686ojoyd8pvnm3",
      screenshots: [
        {
          src: "/projects/forest-fire-prediction/screenshot-1.png",
          caption: "Exploratory data analysis and meteorological feature correlation.",
        },
        {
          src: "/projects/forest-fire-prediction/screenshot-2.png",
          caption: "Random Forest model evaluation metrics and feature importance.",
        },
      ],
    },
    challenges: [
      {
        challenge: "Overfitting on small meteorological subsets with correlated weather variables.",
        solution:
          "Used Random Forest depth constraints, cross-validation, and feature-importance pruning to stabilize test accuracy at 90%.",
      },
    ],
    links: {
      liveDemo: "",
      github: "https://github.com/SubhankarChand",
    },
  },
  {
    slug: "ai-video-analytics",
    title: "AI Video Analytics",
    category: "ai",
    accent: "blue",
    highlight: "YOLOv8 · OpenVINO Edge",
    shortDescription:
      "Real-time Customer Experience Analytics System for retail. Leverages computer vision to track visitor footfall and emotion.",
    tags: ["OpenCV", "YOLOv8", "Flask", "OpenVINO"],
    meta: {
      role: "AI Trainee (Intel Unnati)",
      timeline: "2025",
      status: "Completed",
    },
    overview:
      "A real-time computer vision analytics system designed for retail environments. It processes live video streams to detect visitor footfall, track movement, and classify facial sentiment—optimized for Intel edge hardware using OpenVINO.",
    problemStatement:
      "Brick-and-mortar retail stores lack real-time visibility into customer engagement, peak footfall hours, and sentiment without expensive proprietary camera hardware.",
    whyBuilt:
      "Developed during the Intel Unnati Industrial Training program to demonstrate how edge-optimized deep learning models can run real-time video analytics on standard CPU hardware.",
    architecture: [
      {
        stage: "01",
        title: "Video Stream Capture",
        detail: "OpenCV frame ingestion from camera or recorded feed",
      },
      {
        stage: "02",
        title: "Person Detection",
        detail: "YOLOv8 detects and tracks visitor bounding boxes",
      },
      {
        stage: "03",
        title: "OpenVINO Optimization",
        detail: "IR model conversion for accelerated edge inference",
      },
      {
        stage: "04",
        title: "Emotion & Footfall Logic",
        detail: "Aggregates visitor counts and sentiment distribution",
      },
      {
        stage: "05",
        title: "Flask Analytics Dashboard",
        detail: "Serves live annotated stream and engagement metrics",
      },
    ],
    technologies: [
      { group: "Computer Vision", items: ["YOLOv8", "OpenCV", "OpenVINO"] },
      { group: "Backend & Web", items: ["Python", "Flask"] },
    ],
    individualContribution: [
      "Integrated YOLOv8 person detection with OpenCV frame-processing pipelines.",
      "Converted and benchmarked deep learning inference models using Intel OpenVINO.",
      "Built the Flask backend to stream annotated video frames and surface footfall/sentiment analytics.",
    ],
    implementationDetails: [
      "Applied frame-skipping and asynchronous inference queues to keep video playback smooth on CPU.",
      "Converted weights to OpenVINO Intermediate Representation (IR) to reduce per-frame inference latency.",
    ],
    media: {
      folder: "/projects/ai-video-analytics",
      videoUrl: "",
      embedUrl: "https://gamma.app/embed/r4myqcr1kjw7xcl",
      screenshots: [
        {
          src: "/projects/ai-video-analytics/screenshot-1.png",
          caption: "Real-time visitor detection and bounding-box tracking.",
        },
        {
          src: "/projects/ai-video-analytics/screenshot-2.png",
          caption: "Retail footfall and customer sentiment analytics summary.",
        },
      ],
    },
    challenges: [
      {
        challenge: "High frame latency when running object detection and emotion classification sequentially on CPU.",
        solution:
          "Optimized inference with Intel OpenVINO IR models and decoupled frame capture from model inference.",
      },
    ],
    links: {
      liveDemo: "",
      github: "https://github.com/SubhankarChand/AI-Powered-Video-Analytics-with-OpenVINO",
    },
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    category: "web",
    accent: "amber",
    highlight: "Flask · MySQL",
    shortDescription:
      "KitabGhar is a full-featured, web-based library management system built with Python (Flask) and MySQL.",
    tags: ["Python", "Flask", "MySQL"],
    meta: {
      role: "Full-Stack Developer",
      timeline: "2024",
      status: "Completed",
    },
    overview:
      "KitabGhar is a web-based library management platform built with Flask and MySQL to manage book catalogs, member registrations, issue/return workflows, and overdue tracking through a clean relational database schema.",
    problemStatement:
      "Small libraries and academic departments often rely on error-prone spreadsheets or paper ledgers to track book inventory, borrower history, and due dates.",
    whyBuilt:
      "Built to apply relational database design (DBMS), SQL querying, and server-side Flask architecture to a practical, multi-user inventory workflow.",
    architecture: [
      {
        stage: "01",
        title: "Web Interface",
        detail: "HTML/CSS templates rendered via Flask Jinja2",
      },
      {
        stage: "02",
        title: "Flask Route Controllers",
        detail: "Handles auth, book search, issue, and return requests",
      },
      {
        stage: "03",
        title: "Data Access Layer",
        detail: "Parameterized SQL queries for safe CRUD operations",
      },
      {
        stage: "04",
        title: "MySQL Database",
        detail: "Normalized tables for books, members, and transactions",
      },
    ],
    technologies: [
      { group: "Backend", items: ["Python", "Flask", "Jinja2"] },
      { group: "Database", items: ["MySQL", "Relational Schema Design"] },
      { group: "Frontend", items: ["HTML", "CSS"] },
    ],
    individualContribution: [
      "Designed the normalized MySQL schema for books, members, and borrow/return transaction logs.",
      "Implemented Flask routes, form validation, and role-based catalog management.",
      "Built search, availability tracking, and due-date management workflows.",
    ],
    implementationDetails: [
      "Used parameterized SQL queries to prevent SQL injection across search and form inputs.",
      "Enforced foreign-key constraints and inventory count updates atomically during issue/return actions.",
    ],
    media: {
      folder: "/projects/library-management-system",
      videoUrl: "",
      embedUrl: "https://gamma.app/embed/ljzh92euombkrni",
      screenshots: [
        {
          src: "/projects/library-management-system/screenshot-1.png",
          caption: "KitabGhar book catalog and availability search view.",
        },
        {
          src: "/projects/library-management-system/screenshot-2.png",
          caption: "Book issue/return and member management dashboard.",
        },
      ],
    },
    challenges: [
      {
        challenge: "Preventing inconsistent book stock counts when books are issued or returned concurrently.",
        solution:
          "Enforced transactional MySQL updates and relational constraints linking active loans to available copy counts.",
      },
    ],
    links: {
      liveDemo: "",
      github: "https://github.com/SubhankarChand/Library-Management-System",
    },
  },
];

export const getProjectBySlug = (slug) =>
  projectsData.find((project) => project.slug === slug);
