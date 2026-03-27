const portfolioData = {
  meta: {
    name: "Shivansh Sharma",
    title: "AI/ML Engineer",
    tagline: "Building intelligent systems — from face recognition to multi-agent orchestration.",
    email: "shivanshsharma6438@gmail.com",
    phone: "",
    location: "Jaipur, Rajasthan",
    links: {
      github: "https://github.com/Shivansh7102003",
      linkedin: "https://www.linkedin.com/in/shivansh-sharma-a2006424a",
      resume: null
    }
  },

  bio: {
    short: "AI/ML Engineer building intelligent systems — from face recognition to multi-agent orchestration.",
    medium: "AI/ML developer progressing from foundational data science through production ML pipelines to cutting-edge LLM experimentation. Currently pivoting into RAG and Multi-Agent Systems — the most in-demand frontier in AI.",
    long: "Shivansh Sharma is an AI/ML developer who has progressed from foundational data science work at Celebal Technologies through production ML pipeline development at Netparam Technologies to cutting-edge LLM experimentation at Shodh AI. With a B.Tech in Computer Science (AI/ML) from Suresh Gyan Vihar University, he is now pivoting into the most in-demand frontier: RAG (Retrieval-Augmented Generation) and Multi-Agent Systems. His work spans face recognition, emotion detection, automated interview systems, and LLM-based knowledge assistants — always focused on building systems that are not just intelligent, but production-ready."
  },

  skills: {
    tier1: [
      { name: "Python", category: "language" },
      { name: "Machine Learning", category: "domain" },
      { name: "Deep Learning", category: "domain" },
      { name: "LLM Systems", category: "domain" },
      { name: "RAG", category: "domain", badge: "Actively building" },
      { name: "Multi-Agent Systems", category: "domain", badge: "Actively building" }
    ],
    tier2: [
      { name: "HuggingFace Transformers", category: "framework" },
      { name: "TensorFlow", category: "framework" },
      { name: "Scikit-Learn", category: "framework" },
      { name: "OpenCV", category: "library" },
      { name: "Pandas", category: "library" },
      { name: "NumPy", category: "library" },
      { name: "OpenAI APIs", category: "api" },
      { name: "Prompt Engineering", category: "skill" },
      { name: "Transfer Learning", category: "skill" },
      { name: "WhisperX", category: "tool" },
      { name: "LLM Fine-Tuning", category: "skill" }
    ],
    tier3: [
      { name: "GCP", category: "platform" },
      { name: "Docker", category: "tool" },
      { name: "CI/CD", category: "practice" },
      { name: "Git/GitHub", category: "tool" },
      { name: "Flask", category: "framework" },
      { name: "Streamlit", category: "framework" },
      { name: "MySQL", category: "database" }
    ]
  },

  experience: [
    {
      role: "ML Intern",
      company: "Shodh AI",
      location: "Jaipur",
      duration: "Jan 2024 – Mar 2025",
      highlights: [
        "Improved LLM inference consistency by 20%",
        "Processed 200K+ samples for model training and evaluation",
        "Enhanced algorithm efficiency by 15%"
      ],
      metrics: ["+20% inference consistency", "200K+ samples", "+15% efficiency"]
    },
    {
      role: "Data Science Developer & Trainer",
      company: "Netparam Technologies",
      location: "",
      duration: "Nov 2024 – Jun 2025",
      highlights: [
        "Trained 25+ interns on ML fundamentals and production pipelines",
        "Built face recognition system with 78%+ accuracy",
        "Delivered 5+ ML projects end-to-end",
        "Reduced preprocessing time by 45%"
      ],
      metrics: ["25+ interns trained", "78%+ face recognition", "5+ projects", "-45% preprocessing"]
    },
    {
      role: "Data Science Intern",
      company: "Celebal Technologies",
      location: "",
      duration: "May 2025 – Jul 2025",
      highlights: [
        "Built 10+ ML pipelines from data ingestion to deployment",
        "Achieved 85–92% accuracy across multiple models",
        "Reduced development time by 30% with GenAI workflows",
        "Improved deployment efficiency by 40%"
      ],
      metrics: ["10+ pipelines", "85–92% accuracy", "-30% dev time", "+40% deploy efficiency"]
    }
  ],

  projects: [
    {
      id: "multi-agent",
      name: "Multi-Agent Task Automation System",
      description: "An orchestration system where multiple AI agents collaborate to automate complex tasks — from research to execution.",
      longDescription: "Demonstrates multi-agent design patterns, task decomposition, and inter-agent communication. Each agent specializes in a subtask and coordinates through a central orchestrator.",
      status: "in-progress",
      tier: "flagship",
      techStack: ["Python", "Multi-Agent Frameworks", "LLMs"],
      githubUrl: "https://github.com/Shivansh7102003/Multi-Agent-Task-Automation-System",
      metrics: []
    },
    {
      id: "rag-assistant",
      name: "RAG-based Company Knowledge Assistant",
      description: "A Retrieval-Augmented Generation system that enables employees to query company knowledge bases using natural language.",
      longDescription: "Combines semantic search with LLM-powered answer generation. Ingests documents, creates vector embeddings, and serves answers grounded in source material.",
      status: "in-progress",
      tier: "flagship",
      techStack: ["Python", "RAG", "Vector DBs", "LLMs"],
      githubUrl: "https://github.com/Shivansh7102003/RAG-based-Company-Knowledge-Assistant",
      metrics: []
    },
    {
      id: "vectorless-bot",
      name: "Vectorless Chat Bot",
      description: "A conversational AI bot that operates without traditional vector databases — exploring lightweight, alternative retrieval strategies.",
      longDescription: "Explores faster deployment and lower infrastructure costs by eliminating the vector database dependency. Uses alternative retrieval strategies for context-aware responses.",
      status: "in-progress",
      tier: "flagship",
      techStack: ["Python", "LLMs", "NLP"],
      githubUrl: "https://github.com/Shivansh7102003/vectorless-chat-bot",
      metrics: []
    },
    {
      id: "marco-ai",
      name: "Marco AI Interview Simulator",
      description: "Automated AI interview system — conducts behavioral interviews with 90% accuracy and detects cheating with 85% precision.",
      longDescription: "Complete evaluation in 30 minutes. Uses GPT/DeepSeek for question generation and response analysis. Tracks candidate responses and provides structured feedback.",
      status: "complete",
      tier: "flagship",
      techStack: ["Python", "GPT/DeepSeek", "Flask"],
      githubUrl: "https://github.com/Shivansh7102003/Marco-ai-interview-simualtor",
      metrics: ["90% accuracy", "85% cheat detection", "30 min evaluation"],
      stars: 1
    },
    {
      id: "ragaii",
      name: "RAGAII",
      description: "An advanced RAG implementation exploring retrieval-augmented inference patterns.",
      longDescription: "MIT Licensed. Explores different retrieval strategies and inference patterns for RAG applications.",
      status: "complete",
      tier: "supporting",
      techStack: ["Python", "RAG"],
      githubUrl: "https://github.com/Shivansh7102003/ragaii",
      metrics: [],
      license: "MIT"
    },
    {
      id: "ai-agents-journey",
      name: "AI Agents Journey",
      description: "A learning repository documenting the journey from basic AI agents to complex multi-agent architectures.",
      longDescription: "Hands-on experiments progressing from simple agent patterns to sophisticated multi-agent orchestration.",
      status: "complete",
      tier: "supporting",
      techStack: ["Jupyter Notebook", "Python"],
      githubUrl: "https://github.com/Shivansh7102003/ai-agents-journey",
      metrics: []
    },
    {
      id: "nasa-space-apps",
      name: "NASA Space Apps",
      description: "NASA Space Apps Challenge project — applying ML techniques to space-related datasets.",
      longDescription: "Applied machine learning to analyze and visualize space-related datasets for the NASA Space Apps Challenge.",
      status: "complete",
      tier: "supporting",
      techStack: ["Python"],
      githubUrl: "https://github.com/Shivansh7102003/nasa-space-apps-1",
      metrics: [],
      stars: 1,
      license: "MIT"
    },
    {
      id: "celebal-final",
      name: "Celebal Final Project",
      description: "Capstone project from Celebal Technologies internship — end-to-end ML pipeline with deployment.",
      longDescription: "Complete machine learning pipeline from data ingestion through model training to deployment.",
      status: "complete",
      tier: "supporting",
      techStack: ["Jupyter Notebook", "Python"],
      githubUrl: "https://github.com/Shivansh7102003/celebal-final-project",
      metrics: []
    },
    {
      id: "amazon-ml",
      name: "Amazon ML Challenge",
      description: "Competitive ML challenge entry — applying classification/prediction models to Amazon dataset.",
      longDescription: "Applied advanced classification and prediction models to Amazon's dataset for competitive ML challenge.",
      status: "complete",
      tier: "supporting",
      techStack: ["Python"],
      githubUrl: "https://github.com/Shivansh7102003/amazon-ml-challenge",
      metrics: []
    },
    {
      id: "compiler",
      name: "Compiler Construction",
      description: "Built a compiler from scratch — lexer, parser, AST. Demonstrates deep CS fundamentals.",
      longDescription: "Complete compiler implementation with lexical analysis, parsing, and abstract syntax tree generation.",
      status: "complete",
      tier: "learning",
      techStack: ["Python"],
      githubUrl: "https://github.com/Shivansh7102003/compiler-construction",
      metrics: []
    },
    {
      id: "bootloader",
      name: "Custom Bootloader",
      description: "Low-level systems programming — built a custom bootloader.",
      longDescription: "Explored low-level systems programming by building a custom bootloader from scratch.",
      status: "complete",
      tier: "learning",
      techStack: ["Python"],
      githubUrl: "https://github.com/Shivansh7102003/custom-bootloader",
      metrics: []
    },
    {
      id: "dsa-bootcamp",
      name: "DSA Bootcamp",
      description: "Data structures & algorithms practice repository.",
      longDescription: "Comprehensive data structures and algorithms practice and implementation.",
      status: "complete",
      tier: "learning",
      techStack: ["Python"],
      githubUrl: "https://github.com/Shivansh7102003/DSA-bootcamp",
      metrics: []
    },
    {
      id: "python-dsa",
      name: "Python DSA",
      description: "Python-based data structures & algorithms implementations.",
      longDescription: "Data structures and algorithms implemented in Python with detailed explanations.",
      status: "complete",
      tier: "learning",
      techStack: ["Python"],
      githubUrl: "https://github.com/Shivansh7102003/pyhtondsa",
      metrics: []
    },
    {
      id: "celebal-internship",
      name: "Celebal Internship",
      description: "Weekly assignments from Celebal Technologies Data Science internship.",
      longDescription: "Collection of weekly assignments covering various data science topics and techniques.",
      status: "complete",
      tier: "learning",
      techStack: ["Jupyter Notebook"],
      githubUrl: "https://github.com/Shivansh7102003/celebal-internship",
      metrics: []
    },
    {
      id: "week-8",
      name: "Week 8",
      description: "Specific week's ML exercises and experiments.",
      longDescription: "Machine learning exercises and hands-on experiments from week 8 curriculum.",
      status: "complete",
      tier: "learning",
      techStack: ["Jupyter Notebook"],
      githubUrl: "https://github.com/Shivansh7102003/week-8-",
      metrics: []
    },
    {
      id: "dstt-project",
      name: "DSTT Project",
      description: "Data science tools and techniques project.",
      longDescription: "Exploration of various data science tools and techniques through practical implementation.",
      status: "complete",
      tier: "learning",
      techStack: ["Jupyter Notebook"],
      githubUrl: "https://github.com/Shivansh7102003/dstt-project",
      metrics: []
    },
    {
      id: "aca",
      name: "ACA",
      description: "Applied computer architecture project.",
      longDescription: "Applied computer architecture concepts and implementation.",
      status: "complete",
      tier: "learning",
      techStack: ["HTML"],
      githubUrl: "https://github.com/Shivansh7102003/aca",
      metrics: []
    },
    {
      id: "assignments",
      name: "Assignments",
      description: "University coursework assignments.",
      longDescription: "Collection of university coursework assignments across various CS topics.",
      status: "complete",
      tier: "learning",
      techStack: ["Java"],
      githubUrl: "https://github.com/Shivansh7102003/assignments",
      metrics: []
    },
    {
      id: "face-recognition",
      name: "Advanced Face Recognition System",
      description: "CNN-based face recognition with augmentation and hyperparameter tuning.",
      longDescription: "Built a production-grade face recognition system using convolutional neural networks with data augmentation and extensive hyperparameter tuning.",
      status: "complete",
      tier: "learning",
      techStack: ["Python", "TensorFlow", "OpenCV", "CNNs"],
      githubUrl: null,
      metrics: ["78% accuracy", "+34% reliability", "-40% inference time"]
    },
    {
      id: "dedup-simulator",
      name: "Cloud Data Deduplication Simulator",
      description: "SHA-256 hashing based deduplication system.",
      longDescription: "Built a cloud data deduplication simulator using SHA-256 hashing to identify and eliminate redundant data blocks.",
      status: "complete",
      tier: "learning",
      techStack: ["Python", "SHA-256"],
      githubUrl: null,
      metrics: ["-65% redundant data", "-32% storage cost", "98% detection precision"]
    }
  ],

  achievements: [
    {
      title: "Reliance Undergraduate Scholar",
      detail: "Top 0.25% nationally",
      icon: "trophy",
      year: null
    },
    {
      title: "ICML 41st Conference Co-author",
      detail: "Research paper presented at ICML 41st Conference",
      icon: "paper",
      year: null
    }
  ],

  education: {
    degree: "B.Tech Computer Science (AI/ML)",
    university: "Suresh Gyan Vihar University",
    duration: "2022–2026",
    specialization: "Artificial Intelligence & Machine Learning"
  },

  themeCount: 20
};

export default portfolioData;
