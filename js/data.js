/* Portfolio content data */

const PORTFOLIO_DATA = {
  personal: {
    name: "Md. Mehedi Hasan Shuvo",
    shortName: "MH Shuvo",
    title: "AI Engineer & Researcher",
    email: "mdmehedihasanshuvo994@gmail.com",
    phone: "+8801954-596854",
    location: "Dhaka, Bangladesh",
    github: "https://github.com/MH-SHUVO20",
    linkedin: "https://www.linkedin.com/in/mh-shuvo-aiub/",
    portfolio: "https://mhshuvo.me/",
    facebook: "https://www.facebook.com/mh.shuvo.7370",
    avatar: "assets/img/mehedi.jpg",
    resumePDF: "assets/resume/Md_Mehedi_Hasan_Shuvo_AI_Engineer_Resume.pdf",
  },

  skills: [
    {
      icon: "fas fa-diagram-project",
      cat: "ai",
      category: "LLMs & Agents",
      title: "AI Agents & Chatbots",
      tags: ["LangChain", "LangGraph", "n8n Workflow Automation", "AI Chatbots", "Multi-Agent Systems", "CrewAI", "LlamaIndex", "Tool Calling", "ReAct Agents", "Memory Management", "Prompt Engineering", "OpenAI API", "Gemini API", "Groq", "Anthropic API", "Ollama"],
    },
    {
      icon: "fas fa-eye",
      cat: "ai",
      category: "Deep Learning & CV",
      title: "Computer Vision",
      tags: ["YOLO Models (v8/v11/v12)", "Object Detection", "Image Classification", "CNN", "Vision Transformers (ViT)", "Transfer Learning", "Model Optimization", "OpenCV"],
    },
    {
      icon: "fas fa-server",
      cat: "eng",
      category: "Automation & Backend",
      title: "n8n & Backend Engineering",
      tags: ["n8n Automation", "FastAPI", "Webhook Architecture", "Docker", "Docker Compose", "Redis", "REST APIs", "Azure Container Apps", "API Orchestration", "Microservices"],
    },
    {
      icon: "fas fa-language",
      cat: "ai",
      category: "NLP & Text AI",
      title: "NLP & RAG Systems",
      tags: [
        "Retrieval-Augmented Generation (RAG)",
        "Semantic Search & Embeddings",
        "BERT & Transformer Fine-tuning",
        "Sentiment Analysis",
        "Named Entity Recognition (NER)",
        "Question Answering Systems",
        "Tokenization & Text Preprocessing",
        "Language Model Evaluation (BLEU · ROUGE)",
      ],
    },
    {
      icon: "fas fa-network-wired",
      cat: "ai",
      category: "Neural Networks",
      title: "Deep Neural Networks",
      tags: [
        "Feedforward Neural Networks (FNN)",
        "Convolutional Neural Networks (CNN)",
        "Recurrent Neural Networks (RNN)",
        "Long Short-Term Memory (LSTM)",
        "Gated Recurrent Unit (GRU)",
        "Transformer Architecture",
        "Vision Transformer (ViT)",
        "Generative Adversarial Networks (GAN)",
        "Variational Autoencoders (VAE)",
        "Graph Neural Networks (GNN)",
        "Attention Mechanisms & Self-Attention",
        "Residual Networks (ResNet)",
        "Backpropagation & Gradient Descent",
      ],
    },
    {
      icon: "fas fa-chart-line",
      cat: "ai",
      category: "Machine Learning",
      title: "Classical ML",
      tags: [
        "Supervised & Unsupervised Learning",
        "XGBoost / LightGBM / CatBoost",
        "SVM & Kernel Methods",
        "Bayesian Optimization",
        "Ensemble & Boosting Methods",
        "Dimensionality Reduction (PCA · t-SNE · UMAP)",
        "Anomaly Detection",
        "Hyperparameter Tuning (Optuna)",
        "Cross-Validation & Regularization",
        "Feature Engineering & Selection",
        "Time Series Forecasting (LSTM · ARIMA)",
        "Class Imbalance Handling (SMOTE)",
      ],
    },
    {
      icon: "fas fa-cubes",
      cat: "ai",
      category: "Frameworks",
      title: "ML Libraries",
      tags: ["PyTorch", "TensorFlow", "Keras", "HuggingFace Transformers", "OpenCV", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    },
    {
      icon: "fas fa-database",
      cat: "eng",
      category: "Databases",
      title: "Data & Storage",
      tags: ["Supabase", "pgvector", "PostgreSQL", "MongoDB", "ChromaDB", "FAISS", "Pinecone", "MySQL", "SQLite", "Relational Schema Design", "Query Optimization"],
    },
    {
      icon: "fas fa-code",
      cat: "lang",
      category: "Programming",
      title: "Languages",
      tags: ["Python (Primary)", "JavaScript", "C#", "Java", "R", "C++", "C", "HTML5", "CSS3", "LaTeX"],
    },
    {
      icon: "fas fa-wrench",
      cat: "tools",
      category: "Dev Tools",
      title: "Tools & Platforms",
      tags: ["n8n", "Docker", "Git", "GitHub", "Supabase", "VS Code", "Jupyter Notebook", "Google Colab", "Kaggle", "LaTeX"],
    },
    {
      icon: "fas fa-microscope",
      cat: "tools",
      category: "Research Practices",
      title: "Research Skills",
      tags: ["Experimental Design", "Model Benchmarking", "IEEE Paper Writing", "Peer Review", "mAP/F1 Evaluation", "Reproducibility", "Systematic Benchmarking"],
    },
    {
      icon: "fas fa-chalkboard-user",
      cat: "tools",
      category: "Teaching & Mentorship",
      title: "Tutoring & Education",
      tags: [
        "6+ Years Teaching Experience",
        "English Medium (4+ Years)",
        "One-to-One & Group Tutoring",
        "Online & In-Person",
        "Physics · Chemistry · Biology",
        "Mathematics & Higher Maths",
        "Computer Science & ICT",
        "O Level & A Level Preparation",
        "SSC & HSC Coaching",
        "Coaching Center Co-Management (500+ Students)",
        "CareTutors 5-Star Rated Tutor",
      ],
    },
  ],

  research: [
    {
      num: "01",
      title: "Deep Learning Based Real-Time Hand Detection Using First-Person Egocentric Perspectives",
      venue: "IEEE/ACS AICCSA 2025: 22nd Int'l Conference on Computer Systems and Applications",
      badges: ["CORE RANKED", "Published"],
      link: "https://ieeexplore.ieee.org/document/11315447",
      doi: "10.1109/AICCSA66935.2025.11315447",
      bibtex: `@inproceedings{shuvo2025deep,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2025 IEEE/ACS 22nd International Conference on Computer Systems and Applications (AICCSA)},
  title={Deep Learning Based Real-Time Hand Detection Using First-Person Egocentric Perspectives},
  year={2025},
  doi={10.1109/AICCSA66935.2025.11315447}
}`,
    },
    {
      num: "02",
      title: "A Deep Learning-Based Framework for Accurate Detection and Classification of On-Road Vehicles Using Improved YOLOv11",
      venue: "IEEE ECCE 2025: Int'l Conference on Electrical, Computer and Communication Engineering",
      badges: ["Published"],
      link: "https://ieeexplore.ieee.org/document/11013964",
      doi: "10.1109/ECCE64574.2025.11013964",
      bibtex: `@inproceedings{shuvo2025framework,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2025 International Conference on Electrical, Computer and Communication Engineering (ECCE)},
  title={A Deep Learning-Based Framework for Accurate Detection and Classification of On-Road Vehicles Using Improved YOLOv11},
  year={2025},
  doi={10.1109/ECCE64574.2025.11013964}
}`,
    },
    {
      num: "03",
      title: "DBNet: Automated Driver Behavior Analysis for Road Safety Using Vision-Based Systems",
      venue: "IEEE RAAICON 2025: 4th Int'l Conference on Robotics, Automation, AI and IoT",
      badges: ["First Author", "Published"],
      link: "https://ieeexplore.ieee.org/abstract/document/11502532",
      doi: "10.1109/RAAICON69033.2025.11502532",
      bibtex: `@inproceedings{shuvo2025dbnet,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2025 4th International Conference on Robotics, Automation, AI and IoT (RAAICON)},
  title={DBNet: Automated Driver Behavior Analysis for Road Safety Using Vision-Based Systems},
  year={2025},
  doi={10.1109/RAAICON69033.2025.11502532}
}`,
    },
    {
      num: "04",
      title: "TOM-YOLO: Tomato Leaf Disease Detection Using Enhanced YOLOv12 Framework",
      venue: "IEEE RAAICON 2025: 4th Int'l Conference on Robotics, Automation, AI and IoT",
      badges: ["Published"],
      link: "https://ieeexplore.ieee.org/abstract/document/11502039",
      doi: "10.1109/RAAICON69033.2025.11502039",
      bibtex: `@inproceedings{shuvo2025tomyolo,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2025 4th International Conference on Robotics, Automation, AI and IoT (RAAICON)},
  title={TOM-YOLO: Tomato Leaf Disease Detection Using Enhanced YOLOv12 Framework},
  year={2025},
  doi={10.1109/RAAICON69033.2025.11502039}
}`,
    },
    {
      num: "05",
      title: "An Enhanced YOLOv11 Framework for Automatic Lumbar Spine Level Detection",
      venue: "IEEE ICCIT 2025: 28th Int'l Conference on Computer and Information Technology",
      badges: ["Published"],
      link: "https://ieeexplore.ieee.org/abstract/document/11491805",
      doi: "10.1109/ICCIT68739.2025.11491805",
      bibtex: `@inproceedings{shuvo2025lumbar,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2025 28th International Conference on Computer and Information Technology (ICCIT)},
  title={An Enhanced YOLOv11 Framework for Automatic Lumbar Spine Level Detection},
  year={2025},
  doi={10.1109/ICCIT68739.2025.11491805}
}`,
    },
    {
      num: "06",
      title: "Proactive AI and Machine Learning Strategies for Network Threat Detection with Adaptive Explainable Intelligence",
      venue: "IEEE FET 2026: Int'l Conference on Frontier of Engineering and Technology",
      badges: ["Published", "IEEE"],
      link: "https://ieeexplore.ieee.org/author/621212562613368",
      bibtex: `@inproceedings{shuvo2026proactive,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2026 IEEE International Conference on Frontier of Engineering and Technology (FET)},
  title={Proactive AI and Machine Learning Strategies for Network Threat Detection with Adaptive Explainable Intelligence},
  year={2026}
}`,
    },
    {
      num: "07",
      title: "MS-YOLOv12: An Enhanced Real-Time Recyclable Waste Detection and Classification Framework",
      venue: "IEEE FET 2026: Int'l Conference on Frontier of Engineering and Technology",
      badges: ["Published", "IEEE"],
      link: "https://ieeexplore.ieee.org/author/621212562613368",
      bibtex: `@inproceedings{shuvo2026msyolo,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={2026 IEEE International Conference on Frontier of Engineering and Technology (FET)},
  title={MS-YOLOv12: An Enhanced Real-Time Recyclable Waste Detection and Classification Framework},
  year={2026}
}`,
    },
  ],

  upcomingResearch: [
    {
      num: "08",
      title: "SoftSense-HFS: An Explainable Hybrid Ensemble Soft Sensor with Hybrid Feature Selection for SCADA Time-Series Phosphate Estimation",
      venue: "ECCT 2026 · Accepted paper under consideration for a Taylor & Francis book chapter",
      status: "accepted",
      badges: ["First Author", "Taylor & Francis Consideration"],
      ctaLabel: "Accepted (In Press)",
      bibtex: `@inproceedings{shuvo2026softsense,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={ECCT 2026 (Under Consideration for Taylor & Francis Book Chapter)},
  title={SoftSense-HFS: An Explainable Hybrid Ensemble Soft Sensor with Hybrid Feature Selection for SCADA Time-Series Phosphate Estimation},
  year={2026}
}`,
    },
    {
      num: "09",
      title: "Explainable Hybrid Ensemble for Breast Cancer Malignancy Prediction Using Clinically-Motivated Feature Engineering and Nested Cross-Validation",
      venue: "ECCT 2026 · Accepted paper under consideration for a Taylor & Francis book chapter",
      status: "accepted",
      badges: ["First Author", "Taylor & Francis Consideration"],
      ctaLabel: "Accepted (In Press)",
      bibtex: `@inproceedings{shuvo2026breastcancer,
  author={Shuvo, Md. Mehedi Hasan and others},
  booktitle={ECCT 2026 (Under Consideration for Taylor & Francis Book Chapter)},
  title={Explainable Hybrid Ensemble for Breast Cancer Malignancy Prediction Using Clinically-Motivated Feature Engineering and Nested Cross-Validation},
  year={2026}
}`,
    },
  ],

  projects: [
    {
      id: "nirovaai",
      title: "NirovaAI",
      cat: "llm",
      catLabel: "Featured Product",
      codeLabel: "AI",
      image: "assets/img/projects/nirovaai-hero.png",
      video: null,
      featured: true,
      featuredLabel: "Live Web App",
      kicker: "Clinical triage, dengue risk, OCR, and bilingual health guidance",
      impact: "Built end to end for Bangladesh healthcare workflows, combining React UI, FastAPI services, ML inference, RAG grounding, and Azure Container Apps deployment.",
      description: "Healthcare AI platform combining symptom triage, disease-risk screening, lab report OCR, skin image analysis, and bilingual Bangla/English guidance.",
      fullDesc: "Architected and shipped NirovaAI as a full-stack healthcare AI platform for Bangladesh-focused users. It supports 41+ disease workflows, dengue risk scoring, skin and lab-report analysis, retrieval-augmented medical guidance, authenticated patient timelines, and admin analytics. Built with React and Tailwind on the frontend, FastAPI services, MongoDB Atlas, Redis caching, ML risk models, Gemini Vision analysis, Docker packaging, Azure Container Apps, Bicep, and GitHub Actions CI/CD.",
      highlights: [
        "Supports 41+ disease workflows with bilingual Bangla and English guidance",
        "Integrates symptom triage, dengue risk scoring, skin analysis, lab-report OCR, and health chat",
        "Grounds medical RAG responses in Bangladesh and WHO reference material",
        "Implements authenticated patient timelines, admin analytics, streaming responses, and Redis caching",
        "Containerized and deployed on Azure Container Apps via Bicep and GitHub Actions CI/CD",
      ],
      stack: ["React", "FastAPI", "MongoDB Atlas", "Redis", "RAG", "XGBoost", "Gemini Vision", "Azure", "Docker"],
      github: "https://github.com/MH-SHUVO20/Nirova-Ai",
      demo: "https://nirovaai.app",
      docs: "https://github.com/MH-SHUVO20/Nirova-Ai",
    },
    {
      id: "agent-bd",
      title: "Multi-Tool AI Agent (Bangladesh Data)",
      cat: "llm",
      catLabel: "LLM / NLP",
      codeLabel: "LLM",
      image: null,
      video: null,
      description: "LangChain and LangGraph agent integrating multiple SQLite databases and web search APIs with dynamic SQL tool-calling and conversation memory.",
      fullDesc: "Built a multi-database AI agent using LangChain and LangGraph that connects multiple SQLite databases and web search APIs. The agent selects SQL tools based on user queries, retains conversation memory, and formats structured answers through prompt pipelines tuned for Bangladesh-specific datasets.",
      highlights: [
        "Dynamic SQL tool-calling with schema-aware query generation",
        "Multi-database routing with LangGraph state management",
        "Web search API integration for current information lookup",
        "Memory-augmented multi-turn conversation handling",
        "Structured output pipelines for consistent SQL results",
      ],
      stack: ["LangChain", "LangGraph", "SQLite", "Python", "OpenAI API"],
      github: "https://github.com/MH-SHUVO20/multi-tool-ai-agent-bd",
      demo: null,
    },
    {
      id: "yolo-api",
      title: "Bangladeshi Taka Note Detection API",
      cat: "cv",
      catLabel: "Computer Vision",
      codeLabel: "CV",
      image: null,
      video: null,
      description: "FastAPI microservice exposing a custom-trained YOLOv11 model for Bangladeshi taka note and coin detection with Redis caching and Docker Compose.",
      fullDesc: "Built and deployed a currency detection microservice using custom-trained YOLOv11 weights for Bangladeshi taka notes and coins. FastAPI serves prediction endpoints, Redis caches repeated responses, Docker Compose bundles the stack, and Render hosts the live OpenAPI docs.",
      highlights: [
        "Custom YOLOv11 weights trained on Bangladeshi taka notes and coins",
        "FastAPI endpoints with interactive Swagger UI at /docs",
        "Redis response caching (enabled in Docker Compose)",
        "Single-command reproducible startup via Docker Compose",
        "Live deployment hosted on Render",
      ],
      stack: ["YOLOv11", "FastAPI", "Docker", "Redis", "Python", "PyTorch"],
      github: "https://github.com/MH-SHUVO20/Bangladeshi_taka_note_detection_api",
      demo: "https://bangladeshi-taka-note-detection-api.onrender.com/docs",
    },
    {
      id: "llm-pipeline",
      title: "LLM Article Analysis Pipeline",
      cat: "llm",
      catLabel: "LLM / NLP",
      codeLabel: "LLM",
      image: null,
      video: "https://drive.google.com/file/d/1nuUUoH8o-r7B2mCnu4G__QLSFpus0GyL/preview",
      description: "Automated workflow chaining Streamlit, FastAPI, n8n, OpenAI API, Google Sheets, and Gmail for structured document analysis and email reporting.",
      fullDesc: "Designed an automated article analysis pipeline connecting a Streamlit upload UI, a FastAPI backend, n8n workflow orchestration, OpenAI API extraction, Google Sheets logging, and Gmail report delivery.",
      highlights: [
        "Multi-service orchestration in n8n",
        "OpenAI API structured JSON extraction",
        "Automated Google Sheets logging and Gmail delivery",
        "Streamlit interface for document submission and status tracking",
        "Stage-level error handling across the workflow",
      ],
      stack: ["OpenAI API", "n8n", "FastAPI", "Streamlit", "Google Sheets API", "Gmail API"],
      github: "https://github.com/MH-SHUVO20/Automated-AI-Article-Analyzer",
      demo: null,
    },
    {
      id: "bert-nlp",
      title: "BERT Fine-Tuning for Question Answering",
      cat: "llm",
      catLabel: "LLM / NLP",
      codeLabel: "NLP",
      image: null,
      video: null,
      description: "Fine-tuned bert-base-uncased on SQuAD v1.1 achieving 71.15% Exact Match and 80.97% F1 using HuggingFace Transformers and PyTorch.",
      fullDesc: "Fine-tuned BERT (bert-base-uncased) on SQuAD v1.1 for extractive question answering, covering tokenization with offset mapping, AdamW training with linear scheduling, span-based answer extraction, and official Exact Match / F1 evaluation.",
      highlights: [
        "71.15% Exact Match on SQuAD v1.1 validation",
        "80.97% F1-score with span-based answer extraction",
        "HuggingFace Transformers pipeline with PyTorch backend",
        "Offset mapping for token-to-character span alignment",
        "AdamW optimizer with linear learning rate scheduling",
      ],
      stack: ["BERT", "HuggingFace", "PyTorch", "SQuAD v1.1", "Python"],
      github: "https://github.com/MH-SHUVO20/Fine-Tuning-Transformer-Models-for-Question-Answering",
      demo: null,
    },
    {
      id: "citywatch",
      title: "CityWatch: Urban Issue Reporting",
      cat: "web",
      catLabel: "Web / Systems",
      codeLabel: "WEB",
      image: null,
      video: null,
      description: "MVC web app with Citizen, Authority, and Admin roles, AJAX updates, role-based access control, session security, and a normalized MySQL schema.",
      fullDesc: "Built an urban issue reporting web application in PHP and MySQL. Citizens submit infrastructure issues with photos and location details, authorities track and resolve reports, and admins oversee users and permissions with prepared SQL statements and role-based access control.",
      highlights: [
        "Three-tier role system: Citizen, Authority, Admin",
        "AJAX dynamic updates without full page reloads",
        "Role-based access control with XSS and SQL injection safeguards",
        "Normalized relational MySQL database schema",
        "Password hashing and prepared statements throughout",
      ],
      stack: ["PHP", "MySQL", "JavaScript", "AJAX", "HTML5", "CSS3", "MVC"],
      github: "https://github.com/ShahadatHossainShoumik/CityWatch-Smart-Urban-Issue-Reporting-System",
      demo: null,
    },
    {
      id: "medical-detection",
      title: "Medical & Disease Detection Systems",
      cat: "cv",
      catLabel: "Computer Vision",
      codeLabel: "CV",
      image: null,
      video: null,
      description: "Diagnostic computer vision models for lumbar spine level detection (YOLOv11) and tomato leaf disease classification (TOM-YOLO / YOLOv12).",
      fullDesc: "Developed two applied vision systems tied to IEEE conference publications: lumbar spine level detection on X-rays with enhanced YOLOv11 (IEEE ICCIT 2025), and tomato leaf disease classification with TOM-YOLO based on YOLOv12 (IEEE RAAICON 2025).",
      highlights: [
        "IEEE ICCIT 2025 lumbar spine detection with YOLOv11",
        "IEEE RAAICON 2025 tomato disease detection with YOLOv12",
        "Custom augmentation pipelines for medical and leaf datasets",
        "Precision, Recall, F1, and mAP evaluation against YOLOv8/v10/v11 baselines",
      ],
      stack: ["YOLOv11", "YOLOv12", "PyTorch", "OpenCV", "Python", "CNN"],
      github: "https://github.com/MH-SHUVO20",
      demo: null,
    },
    {
      id: "smart-house",
      title: "Smart House Rent Forecasting",
      cat: "ml",
      catLabel: "Machine Learning",
      codeLabel: "ML",
      image: null,
      video: null,
      description: "Regression pipeline for rental price estimation using feature engineering and k-fold cross-validation across Linear Regression, Random Forest, and XGBoost.",
      fullDesc: "Built a regression pipeline for estimating residential rent in Bangladesh, including exploratory data analysis, location encoding and amenity scoring, model benchmarking across Linear Regression, Random Forest, and XGBoost, and k-fold cross-validation using RMSE, MAE, and R².",
      highlights: [
        "Exploratory Data Analysis with Pandas, Matplotlib, and Seaborn",
        "Geo-encoding and amenity feature engineering",
        "Model comparison: Linear Regression, Random Forest, and XGBoost",
        "K-fold cross-validation with RMSE, MAE, and R² evaluation",
      ],
      stack: ["Python", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "Matplotlib"],
      github: "https://github.com/MH-SHUVO20",
      demo: null,
    },
    {
      id: "shuttle",
      title: "AIUB Shuttle Management System",
      cat: "web",
      catLabel: "Web / Systems",
      codeLabel: "SYS",
      image: null,
      video: null,
      description: "C# Windows Forms and MySQL desktop application for campus shuttle routing, schedule CRUD, seat reservations, and role-based user login.",
      fullDesc: "Built a desktop shuttle scheduling application for AIUB campus transport using C# Windows Forms and MySQL, covering route planning, reservation CRUD, indexed query optimization, role-based access, and schedule reporting.",
      highlights: [
        "CRUD workflows for routes, schedules, and student reservations",
        "C# Windows Forms desktop interface",
        "Indexed MySQL relational backend",
        "Role-based user authentication and reporting module",
      ],
      stack: ["C#", "MySQL", "Windows Forms", ".NET", "SQL"],
      github: "https://github.com/MH-SHUVO20",
      demo: null,
    },
    {
      id: "linkedin-agent",
      title: "AI LinkedIn Post Generator",
      cat: "llm",
      catLabel: "LLM / NLP",
      codeLabel: "LLM",
      image: null,
      video: "https://drive.google.com/file/d/1BxXIwrdv0m5u0ceLG21UqOKZtxE-Q5id/preview",
      description: "Multi-agent LangChain router classifying topics (Tech vs General) and delegating drafts to specialized writer agents in English and Bengali.",
      fullDesc: "Built a multi-agent content drafting workflow using LangChain and OpenAI GPT. A router agent categorizes topics into Tech or General and delegates drafting to specialized writers that format 2 to 4 paragraph posts with calls to action in English and Bengali.",
      highlights: [
        "Multi-agent routing: Classifier -> Tech or General Writer",
        "Deterministic conditional routing across agent nodes",
        "Multilingual output support including English and Bengali",
        "Extensible modular writer-node architecture",
      ],
      stack: ["LangChain", "OpenAI API", "Python"],
      github: "https://github.com/MH-SHUVO20/Linked-In-agent",
      demo: null,
    },
    {
      id: "churn-prediction",
      title: "Customer Churn Prediction",
      cat: "ml",
      catLabel: "Machine Learning",
      codeLabel: "ML",
      image: null,
      video: null,
      description: "Classification benchmark comparing Logistic Regression, KNN, Decision Tree, and Random Forest on 7,043 IBM Telco churn records (~80% accuracy, 0.84 ROC-AUC).",
      fullDesc: "Built a churn prediction pipeline on the 7,043-row IBM Telco Customer Churn dataset with preprocessing, stratified splits, four-classifier benchmarking, ROC curve comparison, and feature-importance analysis highlighting contract type, tenure, and monthly charges.",
      highlights: [
        "4-model comparison: Logistic Regression, KNN, Decision Tree, Random Forest",
        "Random Forest top score: ~80% accuracy and ~0.84 ROC-AUC",
        "Top drivers identified: contract type, tenure, monthly charges",
        "Combined ROC curves and false-negative retention analysis",
      ],
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      github: "https://github.com/MH-SHUVO20/Customer-Churn-Prediction-using-Machine-Learning",
      demo: null,
    },
    {
      id: "iris-clustering",
      title: "Unsupervised Learning on Iris Dataset",
      cat: "ml",
      catLabel: "Machine Learning",
      codeLabel: "ML",
      image: null,
      video: null,
      description: "Clustering and dimensionality reduction study using K-Means, PCA (95.81% 2D variance), Ward Hierarchical Clustering, and DBSCAN outlier detection.",
      fullDesc: "Compared K-Means (K=3 confirmed via Elbow Method), 2D PCA retaining 95.81% variance (PC1 72.96%, PC2 22.85%), Ward Hierarchical clustering, and DBSCAN outlier detection on the Iris dataset.",
      highlights: [
        "Elbow Method confirming K=3 optimal clusters",
        "2D PCA retaining 95.81% variance (PC1=72.96%, PC2=22.85%)",
        "Boundary comparison between Ward Hierarchical clustering and K-Means",
        "DBSCAN density outlier detection across epsilon parameters",
      ],
      stack: ["Python", "Scikit-learn", "SciPy", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      github: "https://github.com/MH-SHUVO20/Unsupervised-Learning-on-the-Iris-Dataset-Clustering-Algorithms-and-PCA",
      demo: null,
    },
    {
      id: "titanic-eda",
      title: "EDA on Titanic Dataset",
      cat: "ml",
      catLabel: "Machine Learning",
      codeLabel: "EDA",
      image: null,
      video: null,
      description: "Exploratory data analysis across 891 Titanic passenger records examining survival gaps across gender (74.2% vs 18.9%), passenger class, and age.",
      fullDesc: "Conducted exploratory data analysis on 891 Titanic records: missing-value imputation (median Age, mode Embarked, Cabin dropped at 77% missing), univariate distributions, and multivariate cross-tabulations.",
      highlights: [
        "38.4% baseline survival across 891 passengers",
        "Gender gap: 74.2% female vs 18.9% male survival",
        "Passenger class breakdown: 63% first class vs 24% third class",
        "Age and embarkation port survival distributions",
      ],
      stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      github: "https://github.com/MH-SHUVO20/EDA-Project",
      demo: null,
    },
    {
      id: "data-foundations",
      title: "Foundations of Data Science",
      cat: "ml",
      catLabel: "Machine Learning",
      codeLabel: "DS",
      image: null,
      video: null,
      description: "Structured notebook covering NumPy array operations, Pandas data cleaning on 1,338 insurance rows, and Iris binary classification (~73.3% accuracy).",
      fullDesc: "Five-part data science notebook covering NumPy broadcasting and statistics, Pandas grouping and cleaning on a 1,338-row medical insurance dataset, and binary Logistic Regression on Iris with confusion matrix, precision, recall, and F1 evaluation.",
      highlights: [
        "NumPy 1D/2D array broadcasting, reshaping, and descriptive stats",
        "Pandas groupby transforms and zero-missing cleaning on 1,338 insurance rows",
        "Binary Logistic Regression on Iris achieving 73.3% accuracy",
        "Full confusion matrix, precision, recall, and F1-score breakdown",
      ],
      stack: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
      github: "https://github.com/MH-SHUVO20/Foundations-of-Data-Science",
      demo: null,
    },
    {
      id: "california-housing",
      title: "California Housing Price Prediction",
      cat: "ml",
      catLabel: "Machine Learning",
      codeLabel: "ML",
      image: null,
      video: null,
      description: "Regression comparison on 20,640 California Housing samples: Linear, Ridge, and Lasso (R²=0.5816, RMSE=0.7404) with L1 feature elimination.",
      fullDesc: "Evaluated StandardScaler + Linear Regression, Ridge (alpha=1.0), and Lasso (alpha=0.01) on 20,640 California Housing records. Lasso reached R²=0.5816 and RMSE=0.7404 while zeroing the Population coefficient.",
      highlights: [
        "Three-model comparison: Linear, Ridge (L2), and Lasso (L1)",
        "Lasso top result: R²=0.5816, RMSE=0.7404",
        "L1 regularization zeroed the redundant Population coefficient",
        "Identified MedInc and latitude/longitude as primary price drivers",
      ],
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      github: "https://github.com/MH-SHUVO20/Housing-Price-Prediction",
      demo: null,
    },
    {
      id: "student-mgmt",
      title: "Student Management System",
      cat: "web",
      catLabel: "Web / Systems",
      codeLabel: "JAVA",
      image: null,
      video: null,
      description: "Java Swing desktop app with teacher authentication, 6-field student CRUD and search, interactive JTable row editing, and local File I/O storage.",
      fullDesc: "Built a Java Swing desktop Student Management System for an OOP1 course project with teacher registration/login, CRUD operations across 6 student fields, click-to-edit JTable rows, and file-based persistence without external databases.",
      highlights: [
        "Teacher registration, login, and session state",
        "Student CRUD with search across 6 fields",
        "Interactive JTable with click-to-edit row population",
        "File I/O persistence with zero external database dependency",
      ],
      stack: ["Java", "Swing", "AWT", "File I/O", "OOP"],
      github: "https://github.com/MH-SHUVO20/Student-Management-System",
      demo: null,
    },
    {
      id: "taka-yolo",
      title: "Bangladeshi Taka Detection (YOLOv11)",
      cat: "cv",
      catLabel: "Computer Vision",
      codeLabel: "CV",
      image: null,
      video: null,
      description: "Fine-tuned YOLOv11n on ~1,490 annotated images across 11 Bangladeshi currency denominations, reaching 97.16% mAP@0.50 on NVIDIA T4.",
      fullDesc: "Annotated ~1,490 currency images across 11 Bangladeshi Taka denominations in Roboflow and fine-tuned COCO-pretrained YOLOv11n for 100 epochs on an NVIDIA T4 GPU. Best checkpoint at epoch 54 reached 97.16% mAP@0.50 and was validated on 40 raw unannotated mobile photos.",
      highlights: [
        "97.16% mAP@0.50 at epoch 54 with ~2.6M parameters",
        "7 of 11 currency classes achieved 100% detection accuracy",
        "Transfer learning progressed from 48% mAP (epoch 1) to 97% (epoch 54)",
        "Tested on 40 raw real-world mobile camera images",
      ],
      stack: ["YOLOv11", "Ultralytics", "PyTorch", "Roboflow", "Python", "Colab"],
      github: "https://github.com/MH-SHUVO20/Bangladeshi_Taka_Note_Detection_Using_YOLOv11",
      demo: null,
    },
    {
      id: "cifar10",
      title: "CIFAR-10 Image Classifier (Deep MLP)",
      cat: "cv",
      catLabel: "Computer Vision",
      codeLabel: "DL",
      image: null,
      video: null,
      description: "Four-layer Dense MLP (512-256-128-64) on 60K CIFAR-10 images reaching 48.14% test accuracy with Batch Normalization and Dropout.",
      fullDesc: "Trained a 4-layer Dense Neural Network on CIFAR-10 (512 -> 256 -> 128 -> 64 -> 10 Softmax) with Batch Normalization and Dropout (0.3, 0.3, 0.2) for 20 Adam epochs, reaching 48.14% test accuracy as an MLP spatial-flattening baseline.",
      highlights: [
        "4-layer Dense MLP: 512 -> 256 -> 128 -> 64 -> 10 Softmax",
        "48.14% test accuracy baseline on CIFAR-10",
        "Batch Normalization and staged Dropout (0.3 / 0.3 / 0.2)",
        "Demonstrates spatial limits of flattened image inputs",
      ],
      stack: ["TensorFlow", "Keras", "Python", "NumPy", "Matplotlib"],
      github: "https://github.com/MH-SHUVO20/Deep-Learning-Project-CIFAR-10-Image-Classifier",
      demo: null,
    },
    {
      id: "nn-vs-cnn",
      title: "NN vs CNN: CIFAR-10 Comparison",
      cat: "cv",
      catLabel: "Computer Vision",
      codeLabel: "DL",
      image: null,
      video: null,
      description: "Controlled CIFAR-10 experiment comparing a Dense NN (48.27%) against a 3-block CNN (69.12%) under identical training settings (+20.85 pp).",
      fullDesc: "Trained a plain Dense Neural Network (3,072 flattened inputs) and a 3-stage Conv2D/MaxPool CNN (preserving 32x32x3 spatial dimensions) under identical hyperparameters (Adam, 15 epochs, batch size 64, 20% validation split), measuring a +20.85 percentage-point accuracy gain from spatial convolutions.",
      highlights: [
        "CNN (69.12%) outperformed Dense NN (48.27%) by +20.85 pp",
        "Identical training setup: Adam, 15 epochs, batch 64, 20% val split",
        "CNN used fewer parameters while preserving 32x32x3 spatial structure",
        "Tracked epoch-by-epoch validation convergence curves",
      ],
      stack: ["TensorFlow", "Keras", "Python", "NumPy", "Matplotlib"],
      github: "https://github.com/MH-SHUVO20/Mini-Project-Image-Classification-using-NN-vs-CNN",
      demo: null,
    },
    {
      id: "imdb-sentiment",
      title: "Sentiment Analysis on IMDB Reviews",
      cat: "llm",
      catLabel: "LLM / NLP",
      codeLabel: "NLP",
      image: null,
      video: null,
      description: "Four-way benchmark on 50K IMDB movie reviews comparing TF-IDF + LogReg, Word2Vec, BERT CLS embeddings, and end-to-end fine-tuned BERT.",
      fullDesc: "Benchmarked four sentiment classification pipelines on 50,000 IMDB movie reviews: (1) TF-IDF + Logistic Regression (fast CPU baseline), (2) averaged Word2Vec embeddings, (3) frozen BERT CLS token features, and (4) fine-tuned bert-base-uncased (2 epochs, AdamW lr=2e-5). Compared accuracy, precision, recall, F1, and compute cost.",
      highlights: [
        "Fine-tuned BERT achieved highest accuracy and F1 (2 epochs, lr=2e-5)",
        "TF-IDF + LogReg offered a CPU-only baseline training in 2 to 5 minutes",
        "Compared Word2Vec (dim=100, window=5) and frozen BERT CLS embeddings",
        "Evaluated Precision, Recall, F1, and training runtime trade-offs",
      ],
      stack: ["BERT", "HuggingFace", "PyTorch", "Scikit-learn", "Gensim", "Python"],
      github: "https://github.com/MH-SHUVO20/Sentiment-Analysis-on-IMDB-Movie-Reviews",
      demo: null,
    },
    {
      id: "passport-agent",
      title: "Amar Passport AI Agent",
      cat: "llm",
      catLabel: "LLM / NLP",
      codeLabel: "AGENT",
      image: null,
      video: "https://drive.google.com/file/d/1noGCWW2l9jAl3twMRyJqBXnrWxIW6xmK/preview",
      description: "Four-agent CrewAI pipeline for Bangladesh e-passport guidance: eligibility checks, 2026 BDT fee table lookup, document checklists, and bilingual reports.",
      fullDesc: "Built a sequential 4-agent CrewAI pipeline powered by Meta-Llama-4-Scout-17B on Groq: Policy Guardian verifies age/validity rules, Fee Calculator reads a deterministic 2026 BDT fee table to prevent arithmetic hallucination, Document Architect builds profession-specific checklists, and Report Compiler writes structured English and Bangla (বাংলা) tables. Passed all 5 verification scenarios.",
      highlights: [
        "4-agent sequential pipeline: Policy Guardian -> Fee Calculator -> Doc Architect -> Report Compiler",
        "Passed 5 of 5 test scenarios including minor/senior validity edge cases",
        "Deterministic 2026 BDT fee schedule prevents hallucinated fees",
        "Bilingual English and Bangla structured Markdown reports",
      ],
      stack: ["CrewAI", "LangChain", "Groq", "Llama 4", "Python", "Jupyter"],
      github: "https://github.com/MH-SHUVO20/Amar-Passport-AI-Agent",
      demo: null,
    },
  ],

  education: [
    {
      year: "2022–2026",
      degree: "B.Sc. in Computer Science & Engineering",
      major: "Major: Information Systems",
      institution: "American International University-Bangladesh (AIUB), Dhaka",
      gpa: "CGPA: 3.76 / 4.00",
      desc: "Completed B.Sc. in Computer Science & Engineering with a focus on AI, Machine Learning, Computer Vision, and Deep Learning. Active researcher and IEEE member during the program.",
      courses: ["Data Structures & Algorithms", "Machine Learning", "NLP", "Computer Vision", "Software Engineering", "Database Systems", "Data Warehousing & Mining", "OOP", "Operating Systems"],
    },
    {
      year: "2018–2020",
      degree: "Higher Secondary Certificate (Science)",
      major: "",
      institution: "Govt. Keshab Chandra College, Jhenaidah",
      gpa: "GPA: 5.00 / 5.00",
      desc: "Completed Higher Secondary Certificate in the science stream with GPA 5.00/5.00.",
      courses: ["Higher Mathematics", "Physics", "Chemistry", "Biology", "ICT"],
    },
    {
      year: "2016–2018",
      degree: "Secondary School Certificate (Science)",
      major: "",
      institution: "Garagonj High School",
      gpa: "GPA: 4.67 / 5.00",
      desc: "Completed Secondary School Certificate in the science stream.",
      courses: ["Mathematics", "Physics", "Chemistry", "Biology", "ICT", "Higher Mathematics"],
    },
  ],

  experience: [
    {
      role: "IT Intern",
      org: "Sonali Life Insurance PLC · Core IT Department · Dhaka, Bangladesh",
      period: "Jun 2026–Present",
      type: "Internship",
      icon: "fas fa-building-shield",
      colorClass: "exp-color-cyan",
      desc: "Building and maintaining AI/ML pipelines, RAG systems, and LLM workflows within the Core IT Department to support internal operational systems.",
      highlights: [
        "Develop and test FastAPI backend services and REST APIs integrated with internal databases",
        "Support computer vision, NLP, and workflow automation tasks using PyTorch and LangChain",
        "Participate in code reviews, technical documentation, and Git/GitHub team workflows",
      ],
    },
    {
      role: "AI Automation Intern",
      org: "Infinoz.com · Remote, Bangladesh",
      period: "Mar 2026–May 2026",
      type: "Internship",
      icon: "fas fa-robot",
      colorClass: "exp-color-blue",
      desc: "Built production AI automation workflows with n8n, Supabase, pgvector, and LLM APIs across e-commerce, university, and service platforms.",
      highlights: [
        "Built multi-domain n8n chatbot workflows with intent routing, fallback logic, and Bangla/Banglish support",
        "Engineered multi-tenant RAG pipelines with Supabase and pgvector for isolated client knowledge bases",
        "Developed embedding-based product image matching workflows and handled prompt debugging",
      ],
    },
    {
      role: "AI Researcher",
      org: "American International University-Bangladesh (AIUB)",
      period: "Jan 2024–Present",
      type: "Research",
      icon: "fas fa-flask",
      colorClass: "exp-color-blue",
      desc: "Conducting independent and collaborative research in Computer Vision, Deep Learning, and explainable AI. Authored 9 papers across IEEE conferences and ECCT 2026.",
      highlights: [
        "7 published IEEE papers across AICCSA 2025, ECCE 2025, RAAICON 2025, ICCIT 2025, and FET 2026",
        "2 accepted first-author papers at ECCT 2026 under consideration for Taylor & Francis book chapters",
        "Research focus: YOLO object detection, medical imaging, driver behavior, and explainable ensembles",
      ],
    },
    {
      role: "IEEE Conference Reviewer",
      org: "IEEE: 3ICT 2025 & FET 2026",
      period: "2025–Present",
      type: "Academic Service",
      icon: "fas fa-search",
      colorClass: "exp-color-purple",
      desc: "Peer reviewer for IEEE international conferences, evaluating technical rigor, experimental methodology, and clarity in deep learning and intelligent systems manuscripts.",
      highlights: [
        "Reviewer for IEEE 3ICT 2025 (International Conference on Innovation and Intelligence)",
        "Assigned to the IEEE FET 2026 review committee",
        "Reviewed submissions across Deep Learning, Computer Vision, and IoT",
      ],
    },
    {
      role: "Senior Tutor & Education Consultant",
      org: "Independent & CareTutors · Dhaka, Bangladesh",
      period: "2019–Present",
      type: "Teaching",
      icon: "fas fa-chalkboard-user",
      colorClass: "exp-color-green",
      desc: "Six years teaching science, mathematics, and computer science for O/A Level, SSC, and HSC students; 5-star rated tutor on CareTutors.",
      highlights: [
        "6+ years of tutoring experience, including 4+ years in English-medium curricula",
        "Co-managed a coaching center serving 500+ students in Dhaka",
        "Subjects: Physics, Chemistry, Mathematics, Higher Maths, and Computer Science",
      ],
    },
  ],

  certs: [
    {
      title: "IEEE Student Member Certificate",
      issuer: "IEEE",
      category: "Membership",
      icon: "fas fa-id-card",
      color: "cert-blue",
      year: "2023",
      file: "Certificate/MEMIEEE500.pdf",
    },
    {
      title: "IEEE Computer Society Member Certificate",
      issuer: "IEEE Computer Society",
      category: "Membership",
      icon: "fas fa-laptop-code",
      color: "cert-blue",
      year: "2023",
      file: "Certificate/MEMC016.pdf",
    },
    {
      title: "IEEE Member Certificate",
      issuer: "IEEE",
      category: "Membership",
      icon: "fas fa-certificate",
      color: "cert-blue",
      year: "2023",
      file: "Certificate/101019814.pdf",
    },
    {
      title: "IEEE 3ICT 2025: Conference Certificate",
      issuer: "IEEE 3ICT 2025",
      category: "Academic Service",
      icon: "fas fa-users",
      color: "cert-purple",
      year: "2025",
      file: "Certificate/3ict2025-certificate.pdf",
    },
    {
      title: "ECCE 2025: Author Certificate",
      issuer: "IEEE ECCE 2025",
      category: "Conference Author",
      icon: "fas fa-car",
      color: "cert-cyan",
      year: "2025",
      file: "Certificate/ECCE 2025 Author Certificate.pdf",
    },
    {
      title: "RAAICON 2025: Author Certificate (DBNet)",
      issuer: "IEEE RAAICON 2025",
      category: "Conference Author",
      icon: "fas fa-car",
      color: "cert-purple",
      year: "2025",
      file: "Certificate/Dbnet Raiccon_Author Certificate.jpg",
    },
    {
      title: "RAAICON 2025: Author Certificate (TOM-YOLO)",
      issuer: "IEEE RAAICON 2025",
      category: "Conference Author",
      icon: "fas fa-leaf",
      color: "cert-green",
      year: "2025",
      file: "Certificate/TomYolo_ Raiccon_Author Certificate.jpg",
    },
    {
      title: "ICCIT 2025: Author Certificate",
      issuer: "IEEE ICCIT 2025",
      category: "Conference Author",
      icon: "fas fa-x-ray",
      color: "cert-blue",
      year: "2025",
      file: "Certificate/ICCIT Author Certificate.jpg",
    },
    {
      title: "Certified Tutor",
      issuer: "CareTutors",
      category: "Teaching",
      icon: "fas fa-chalkboard-user",
      color: "cert-green",
      year: "2025",
      file: "Certificate/caretutors_certificate_272420.pdf",
    },
    {
      title: "IT Essentials: Cisco Official Certificate",
      issuer: "Cisco Networking Academy",
      category: "Course Completion",
      icon: "fas fa-network-wired",
      color: "cert-blue",
      year: "2022",
      file: "Certificate/MD MEHEDI HASANSHUVO-INTRODUCTION TO -certificate.pdf",
    },
    {
      title: "IT Essentials: Academy Certificate",
      issuer: "Cisco Networking Academy · AIUB",
      category: "Course Completion",
      icon: "fas fa-laptop",
      color: "cert-blue",
      year: "2022",
      file: "Certificate/MD MEHEDI HASANSHUVO-INTRODUCTION TO -certificate_2.pdf",
    },
  ],

  contactLinks: [
    { icon: "fas fa-envelope", label: "Email", value: "mdmehedihasanshuvo994@gmail.com", href: "mailto:mdmehedihasanshuvo994@gmail.com" },
    { icon: "fab fa-linkedin", label: "LinkedIn", value: "linkedin.com/in/mh-shuvo-aiub", href: "https://linkedin.com/in/mh-shuvo-aiub/" },
    { icon: "fab fa-github", label: "GitHub", value: "github.com/MH-SHUVO20", href: "https://github.com/MH-SHUVO20" },
    { icon: "fas fa-globe", label: "Portfolio", value: "mhshuvo.me", href: "https://mhshuvo.me/" },
    { icon: "fas fa-phone", label: "Phone", value: "+8801954-596854", href: "tel:+8801954596854" },
    { icon: "fas fa-graduation-cap", label: "Google Scholar", value: "scholar.google.com", copy: "https://scholar.google.com/citations?user=yZ4wglYAAAAJ&hl=en", href: "https://scholar.google.com/citations?user=yZ4wglYAAAAJ&hl=en" },
    { icon: "fas fa-flask", label: "ResearchGate", value: "researchgate.net", copy: "https://www.researchgate.net/profile/Mehedi-Hasan-Shuvo-5", href: "https://www.researchgate.net/profile/Mehedi-Hasan-Shuvo-5" },
    { icon: "fab fa-orcid", label: "ORCID", value: "0009-0002-9979-106X", copy: "https://orcid.org/0009-0002-9979-106X", href: "https://orcid.org/0009-0002-9979-106X" },
    { icon: "fas fa-microchip", label: "IEEE Xplore", value: "ieeexplore.ieee.org", copy: "https://ieeexplore.ieee.org/author/621212562613368", href: "https://ieeexplore.ieee.org/author/621212562613368" },
  ],

  now: {
    updated: "Updated Nov 2026",
    items: [
      "Building internal AI/ML workflows, FastAPI services, and REST integrations in the Core IT Department at Sonali Life Insurance PLC.",
      "Finalizing camera-ready revisions for two accepted first-author ECCT 2026 papers under consideration for Taylor & Francis book chapters.",
      "Writing architecture notes from NirovaAI, multi-tenant RAG systems, and YOLOv11 vision deployments.",
    ],
  },

  blog: [
    {
      slug: "nirovaai-bilingual-healthcare-rag",
      title: "Architecting NirovaAI: Grounded Clinical Triage and Bilingual Health Guidance",
      cat: "llm",
      catLabel: "LLMs & RAG",
      date: "Nov 2026",
      isoDate: "2026-11-20",
      readTime: "7 min read",
      featured: true,
      coverImage: "assets/img/blog/cover-nirovaai-rag.webp",
      coverAlt: "Isometric glass clinical pulse layer linked to retrieval index stores via teal signal pathways",
      coverCaption: "Architectural separation between structured XGBoost scoring planes, multimodal OCR parsing, and grounded reference retrieval inside NirovaAI.",
      summary: "Separating deterministic XGBoost disease-risk models, Gemini Vision OCR, and grounded Bangladesh/WHO medical RAG inside a FastAPI and Azure Container Apps deployment.",
      tags: ["FastAPI", "RAG", "XGBoost", "Gemini Vision", "MongoDB Atlas", "Redis", "Azure"],
      sections: [
        {
          heading: "Keeping structured risk models separate from free-text generation",
          paragraphs: [
            "Healthcare workflows break quickly when one prompt attempts risk prediction, lab extraction, and bilingual explanation at once. In NirovaAI, structured screening across 41+ disease workflows and dengue risk prediction stays inside dedicated ML scoring endpoints backed by XGBoost rather than free-form language generation.",
            "When a user uploads a printed lab report or skin image, Gemini Vision handles multimodal extraction first so downstream guidance receives explicit JSON fields instead of guessing numbers from conversation history."
          ]
        },
        {
          heading: "Bilingual grounding against Bangladesh and WHO references",
          paragraphs: [
            "Patients interacting in Bangla or English need medical explanations anchored in local public-health guidance. Retrieval queries fetch vetted chunks from Bangladesh and WHO clinical reference documents before generation begins, returning source context alongside streaming FastAPI responses.",
            "Separating retrieval indexing from patient session logs in MongoDB Atlas kept clinical knowledge updates independent of user timeline history and admin analytics."
          ],
          image: "assets/img/projects/nirovaai-hero.png",
          imageAlt: "Live NirovaAI web application showing bilingual Bangla and English header navigation and clinical workflow metrics",
          imageCaption: "Production NirovaAI interface on nirovaai.app featuring bilingual Bangla/English navigation, 41+ modeled conditions, and dengue screening.",
          code: `POST /api/triage/assess
  ├── 1. Structured ML scoring (XGBoost dengue & risk models)
  ├── 2. Optional multimodal OCR / skin parsing (Gemini Vision)
  └── 3. Grounded RAG synthesis (BD & WHO corpus -> BN/EN reply)`
        },
        {
          heading: "Caching, containers, and reproducible deployment",
          paragraphs: [
            "Repeated reference lookups and frequent risk queries go through Redis caching to cut redundant FastAPI work during bursts. The React frontend and FastAPI backend build into Docker images managed via Azure Bicep templates and automated GitHub Actions workflows for Azure Container Apps."
          ]
        }
      ],
      relatedLinks: [
        { label: "Open Live App (nirovaai.app)", url: "https://nirovaai.app" },
        { label: "Source Repository (GitHub)", url: "https://github.com/MH-SHUVO20/Nirova-Ai" }
      ]
    },
    {
      slug: "multi-scale-yolo-five-ieee-vision-papers",
      title: "Multi-Scale Object Detection Lessons Across Five Published IEEE Vision Studies",
      cat: "cv",
      catLabel: "Computer Vision",
      date: "Nov 2026",
      isoDate: "2026-11-12",
      readTime: "7 min read",
      featured: false,
      coverImage: "assets/img/blog/cover-yolo-vision.webp",
      coverAlt: "Triptych computer vision composition framing a green botanical leaf, highway lens light trails, and lumbar spine radiograph inside teal detection reticles",
      coverCaption: "Applying YOLO backbones across agricultural foliage pathology, multi-class highway traffic, and lumbar vertebral localization.",
      summary: "Field engineering lessons from five 2025 IEEE Computer Vision papers covering egocentric hand detection (AICCSA), road vehicles (ECCE), DBNet and TOM-YOLO (RAAICON), and lumbar spine X-rays (ICCIT).",
      tags: ["YOLOv11", "YOLOv12", "PyTorch", "OpenCV", "IEEE Research", "Object Detection"],
      sections: [
        {
          heading: "Why default detector presets fail outside natural photo benchmarks",
          paragraphs: [
            "Stock YOLO configurations tuned for MS-COCO struggle when domain targets violate standard scale and contrast priors. Across my five 2025 IEEE Computer Vision conference publications, the failure patterns differed sharply by modality: rapid hand self-occlusion in first-person egocentric frames (AICCSA 2025), dense heterogeneous South Asian traffic in on-road vehicle detection (ECCE 2025), and narrow fine-grained lesions on closely overlapping leaves in TOM-YOLO (RAAICON 2025).",
            "In medical imaging such as automatic lumbar spine level detection on X-ray scans (ICCIT 2025) or automated cabin distraction recognition in DBNet (RAAICON 2025), preserving multi-scale spatial cues across neck fusion layers mattered far more than stacking extra parameters."
          ]
        },
        {
          heading: "Matching augmentation and receptive fields to target geometry",
          paragraphs: [
            "Blindly applying aggressive mosaic mixing or heavy hue jitter hurts structured domains: rotating radiographic spine views upside down breaks anatomical level order, while extreme color distortion masks early fungal leaf yellowing in TOM-YOLO. Constraining augmentations per dataset and comparing YOLOv8, YOLOv10, YOLOv11, and YOLOv12 under matched Precision, Recall, F1, and mAP tables isolated real backbone improvements from lucky random seeds."
          ],
          code: `# Per-domain adaptation checklist across published vision studies
Domain Matrix:
  ├── Hands (AICCSA 2025)    -> Motion blur & hand occlusion
  ├── Vehicles (ECCE 2025)   -> Multi-scale anchors (rickshaw-truck)
  ├── DBNet (RAAICON 2025)   -> Fine posture & distraction cues
  ├── TOM-YOLO (RAAICON)     -> Small-lesion neck features (YOLOv12)
  └── Lumbar Spine (ICCIT)   -> Contrast & anatomical order`
        },
        {
          heading: "Transferring academic rigor into recyclable waste and production APIs",
          paragraphs: [
            "Extending these same discipline checks into MS-YOLOv12 for real-time recyclable waste classification (IEEE FET 2026) and real-time Bangladeshi Taka note microservices reinforced one principle: reliable computer vision starts with domain-faithful augmentation policies and class-by-class error inspection rather than swapping model checkpoints at random."
          ]
        }
      ],
      relatedLinks: [
        { label: "Egocentric Hands (IEEE AICCSA)", url: "https://ieeexplore.ieee.org/document/11315447" },
        { label: "Driver Behavior DBNet (IEEE RAAICON)", url: "https://ieeexplore.ieee.org/abstract/document/11502532" },
        { label: "Tomato Disease TOM-YOLO (IEEE RAAICON)", url: "https://ieeexplore.ieee.org/abstract/document/11502039" },
        { label: "Lumbar Spine YOLOv11 (IEEE ICCIT)", url: "https://ieeexplore.ieee.org/abstract/document/11491805" }
      ]
    },
    {
      slug: "auditable-hybrid-ensembles-nested-cv-research",
      title: "Auditable Hybrid Ensembles and Nested Cross-Validation for Clinical and SCADA Signals",
      cat: "research",
      catLabel: "Benchmarks & Research",
      date: "Nov 2026",
      isoDate: "2026-11-04",
      readTime: "6 min read",
      featured: false,
      coverImage: "assets/img/blog/cover-nested-cv.webp",
      coverAlt: "Layered translucent nested calibration plates intersecting emerald, teal, and amber continuous curves over a dot grid",
      coverCaption: "Nested outer/inner validation loops keep feature selection and threshold tuning isolated from generalization reporting.",
      summary: "Why hybrid feature selection, domain-motivated clinical features, and nested validation prevent data leakage across accepted ECCT 2026 studies and tabular benchmarks.",
      tags: ["Nested CV", "Scikit-learn", "XGBoost", "Explainable AI", "SCADA", "Feature Selection"],
      sections: [
        {
          heading: "Where single-split pipelines silently leak test distribution stats",
          paragraphs: [
            "Tabular datasets in clinical screening and industrial SCADA monitoring rarely scale to millions of rows. Running global feature selection or scaler fitting before cross-validation inflates validation accuracy even when every classifier looks conservative on paper.",
            "Across two accepted ECCT 2026 first-author studies under consideration for Taylor & Francis book chapters, SoftSense-HFS for SCADA time-series phosphate estimation and an explainable hybrid ensemble for breast cancer malignancy prediction, keeping feature selection and model tuning strictly inside inner loops preserved clean outer-fold evaluation."
          ]
        },
        {
          heading: "Pairing feature engineering and regularization with interpretable baselines",
          paragraphs: [
            "Complex hybrid ensembles only justify their complexity when they decisively clear lean linear and tree baselines. In earlier regression and classification benchmarks across 20,640 California Housing records and 7,043 IBM Telco churn records, comparing regularized Lasso (R2=0.5816, RMSE=0.7404 with Population shrunk to zero) and Random Forest (~80% accuracy, ~0.84 ROC-AUC) exposed which engineered features genuinely carried predictive signal."
          ],
          code: `Nested Validation Boundary:
  ├── Outer Fold k (held out strictly for unbiased evaluation)
  └── Inner Loop (training partition only)
        ├── Fit scaler / SMOTE / imputer inside inner-train
        ├── Hybrid Feature Selection & clinical feature rank
        └── Tune config -> freeze before outer evaluation`
        },
        {
          heading: "Explainability as a debugging contract across security and medicine",
          paragraphs: [
            "Both clinical stakeholders and industrial SCADA operators refuse black-box point estimates without attribution, a pattern shared with our IEEE FET 2026 study on adaptive explainable network threat detection. Auditing top drivers per fold quickly catches proxy leakage before deployment."
          ]
        }
      ],
      relatedLinks: [
        { label: "IEEE Xplore Author Profile", url: "https://ieeexplore.ieee.org/author/621212562613368" },
        { label: "Google Scholar Publications", url: "https://scholar.google.com/citations?user=yZ4wglYAAAAJ&hl=en" }
      ]
    },
    {
      slug: "deterministic-guardrails-agentic-workflows",
      title: "Choosing Between Agent Routers, LangGraph State, and Lookup Tables",
      cat: "llm",
      catLabel: "LLMs & RAG",
      date: "Oct 2026",
      isoDate: "2026-10-18",
      readTime: "6 min read",
      featured: false,
      coverImage: "assets/img/blog/cover-agentic-guardrails.webp",
      coverAlt: "Translucent routing prism directing teal circuit rails toward locked lookup storage blocks and state graph nodes",
      coverCaption: "Isolating fixed rules and fee math in deterministic modules while reserving LLM inference for intent and synthesis.",
      summary: "Design boundaries learned while building Amar Passport AI Agent, multi-tool SQL agents in LangGraph, and multi-tenant Supabase/pgvector automations.",
      tags: ["LangGraph", "LangChain", "CrewAI", "n8n", "pgvector", "Groq"],
      sections: [
        {
          heading: "Never ask an LLM to recall volatile fee schedules",
          paragraphs: [
            "During development of the Amar Passport AI Agent on CrewAI and Meta-Llama-4-Scout-17B via Groq, fee calculation for Bangladesh e-passports exposed a classic failure mode: language models confuse page counts, validity years, and urgent delivery surcharges across applicant ages.",
            "The fix was isolating policy rules and fee arithmetic cleanly. Policy Guardian validates applicant age against e-passport validity constraints, while the Fee Calculator reads a deterministic 2026 BDT schedule rather than computing numbers from parametric memory. All 5 validation scenarios across minor and senior edge cases passed without fee drift."
          ]
        },
        {
          heading: "When SQL routing needs explicit schema boundaries",
          paragraphs: [
            "In multi-tool-ai-agent-bd, user prompts span separate SQLite datasets and live web queries. Putting explicit schema descriptions and LangGraph state transitions around SQL tool invocation prevented the agent from mixing columns across unrelated tables.",
            "Across client work at Infinoz.com using n8n, Supabase, and pgvector, enforcing tenant isolation at query metadata level played the same role: multi-domain chatbots scale safely only when retrieval filters guarantee client boundaries before prompt construction."
          ]
        }
      ],
      relatedLinks: [
        { label: "Multi-Tool Agent (GitHub)", url: "https://github.com/MH-SHUVO20/multi-tool-ai-agent-bd" },
        { label: "Amar Passport Agent (GitHub)", url: "https://github.com/MH-SHUVO20/Amar-Passport-AI-Agent" }
      ]
    },
    {
      slug: "bert-finetuning-vs-tfidf-embeddings-benchmarks",
      title: "Fine-Tuning BERT vs. TF-IDF, Word2Vec, and Frozen Embeddings",
      cat: "llm",
      catLabel: "LLMs & RAG",
      date: "Oct 2026",
      isoDate: "2026-10-02",
      readTime: "6 min read",
      featured: false,
      coverImage: "assets/img/blog/cover-bert-nlp.webp",
      coverAlt: "Sequence tokens rendered as slate glass columns connected by luminous teal self-attention arcs converging on a warm amber span token",
      coverCaption: "Attention span alignment in fine-tuned transformers compared against sparse n-grams and static word vectors.",
      summary: "Benchmark notes across SQuAD v1.1 extractive QA (71.15% Exact Match, 80.97% F1) and a four-way 50,000-review IMDB sentiment study comparing CPU baselines with PyTorch Transformers.",
      tags: ["BERT", "HuggingFace", "PyTorch", "Scikit-learn", "Word2Vec", "SQuAD v1.1"],
      sections: [
        {
          heading: "What changes across the four NLP representation tiers",
          paragraphs: [
            "Teams often reach directly for a transformer before checking whether simpler bag-of-words features solve 90% of a classification workload. Benchmarking 50,000 IMDB movie reviews across four regimes clarified the compute-vs-representation boundary: TF-IDF paired with Logistic Regression trains in roughly 2 to 5 minutes on CPU alone, making it a strong production sanity check.",
            "Moving through averaged Word2Vec embeddings (dim=100, window=5) and frozen bert-base-uncased [CLS] features showed why static or unadapted representations plateau under negation and sarcasm. Unlocking the full backbone via end-to-end fine-tuning (2 epochs, AdamW lr=2e-5) resolved context-dependent sentiment phrasing cleanly and achieved the top accuracy and F1 score across all four setups."
          ]
        },
        {
          heading: "Subword offset mapping in extractive SQuAD v1.1 Question Answering",
          paragraphs: [
            "Unlike sequence classification, extractive QA adds a subtle bookkeeping pitfall: WordPiece splits words inconsistently between raw character offsets and transformer tokens. Tracking explicit offset mapping alongside AdamW linear learning-rate scheduling let bert-base-uncased recover clean answer spans on SQuAD v1.1 validation at 71.15% Exact Match and 80.97% F1."
          ],
          image: "assets/img/blog/fig-bert-benchmarks.webp",
          imageAlt: "Benchmark comparison card displaying 71.15% Exact Match and 80.97% F1 on SQuAD v1.1 alongside the four-tier 50K IMDB sentiment matrix",
          imageCaption: "Validation performance measured on SQuAD v1.1 span extraction paired with the four IMDB sentiment training regimes.",
          code: `# Extractive QA span recovery with offset alignment
inputs = tokenizer(
    question, context,
    return_offsets_mapping=True, truncation="only_second"
)
start_idx, end_idx = argmax(start_logits), argmax(end_logits)
char_start, _ = inputs["offset_mapping"][start_idx]
_, char_end   = inputs["offset_mapping"][end_idx]
span = context[char_start:char_end]  # 71.15% EM, 80.97% F1`
        }
      ],
      relatedLinks: [
        { label: "BERT SQuAD QA (GitHub)", url: "https://github.com/MH-SHUVO20/Fine-Tuning-Transformer-Models-for-Question-Answering" },
        { label: "50K IMDB Benchmark (GitHub)", url: "https://github.com/MH-SHUVO20/Sentiment-Analysis-on-IMDB-Movie-Reviews" }
      ]
    },
    {
      slug: "yolov11-currency-detection-fastapi",
      title: "Shipping Custom YOLOv11 Bangladeshi Currency Detection Behind FastAPI and Redis",
      cat: "cv",
      catLabel: "Computer Vision",
      date: "Sep 2026",
      isoDate: "2026-09-14",
      readTime: "6 min read",
      featured: false,
      coverImage: "assets/img/blog/cover-currency-yolo.webp",
      coverAlt: "Matte black camera lens framed above fanned teal and gold engraved currency paper patterns inside cyan detection brackets",
      coverCaption: "Packaging custom-trained 11-class Bangladeshi Taka YOLOv11n inference behind Redis-cached FastAPI endpoints.",
      summary: "Training notes from 1,490 annotated images across 11 Taka denominations (97.16% mAP@0.50 at epoch 54) and packaging inference in Docker Compose.",
      tags: ["YOLOv11", "Ultralytics", "FastAPI", "Redis", "Docker", "PyTorch"],
      sections: [
        {
          heading: "Training compact weights across 11 currency denominations",
          paragraphs: [
            "Starting from COCO-pretrained YOLOv11n (~2.6M parameters), I annotated roughly 1,490 images covering 11 Bangladeshi Taka note and coin denominations in Roboflow and trained for 100 epochs on an NVIDIA T4 GPU.",
            "Validation progression climbed from 48% mAP at epoch 1 to a best checkpoint of 97.16% mAP@0.50 at epoch 54, with 7 of the 11 classes reaching 100% detection accuracy. Testing afterward on 40 unannotated mobile camera photos verified behavior under uneven real-world lighting and angles."
          ]
        },
        {
          heading: "Serving FastAPI inference with Redis caching and Swagger docs",
          paragraphs: [
            "A trained PyTorch weight file is not an application until clients can call it predictably. Wrapping the detector in a FastAPI microservice exposed interactive OpenAPI documentation at /docs on Render, while pairing the service with Redis caching inside Docker Compose kept repeated requests fast and deployment single-command reproducible."
          ],
          code: `POST /predict
  ├── Compute frame/upload hash -> check Redis response cache
  ├── On miss: run YOLOv11n PyTorch weights (~2.6M params)
  └── Return class boxes, confidences, and formatted denominations`
        }
      ],
      relatedLinks: [
        { label: "Live API Docs (Swagger UI)", url: "https://bangladeshi-taka-note-detection-api.onrender.com/docs" },
        { label: "API Repository (GitHub)", url: "https://github.com/MH-SHUVO20/Bangladeshi_taka_note_detection_api" },
        { label: "Training Repository (GitHub)", url: "https://github.com/MH-SHUVO20/Bangladeshi_Taka_Note_Detection_Using_YOLOv11" }
      ]
    },
    {
      slug: "spatial-convolutions-vs-flattened-mlp-cifar10",
      title: "Why Spatial Convolutions Outperformed Flattened MLPs by 20.85 Points on CIFAR-10",
      cat: "research",
      catLabel: "Benchmarks & Research",
      date: "Aug 2026",
      isoDate: "2026-08-22",
      readTime: "5 min read",
      featured: false,
      coverImage: "assets/img/blog/cover-cnn-vs-mlp.webp",
      coverAlt: "Isometric 3-channel input patch with a highlighted 3x3 sliding convolution kernel projecting feature planes above a flattened 1D ribbon",
      coverCaption: "Local 3x3 convolutional kernels preserve 2D edge adjacency instead of severing pixel neighborhoods in a 3,072-element flattened vector.",
      summary: "Controlled CIFAR-10 ablation measurements (48.27% Dense NN vs 69.12% CNN) and how inductive spatial priors carry over into YOLO detection papers.",
      tags: ["CNN", "PyTorch", "TensorFlow", "YOLO", "IEEE Research"],
      sections: [
        {
          heading: "Controlled baseline: same optimizer, batch size, and epochs",
          paragraphs: [
            "On CIFAR-10, a 4-layer Dense MLP (512-256-128-64 with Batch Normalization and Dropout) topped out at 48.14% test accuracy. To isolate the cost of flattening 32x32x3 pixels into a 3,072-value vector, I ran a controlled comparison against a 3-block Conv2D/MaxPooling CNN using identical training hyperparameters: Adam, 15 epochs, batch size 64, and a 20% validation split.",
            "Under the exact same budget, the Dense NN finished at 48.27% while the CNN reached 69.12%, a +20.85 percentage-point improvement using fewer parameters because local convolutional kernels preserve 2D edge and texture adjacency."
          ],
          image: "assets/img/blog/fig-cifar10-accuracy.webp",
          imageAlt: "Horizontal bar chart showing 48.14% Dense MLP, 48.27% controlled Dense NN, and 69.12% 3-block CNN accuracy on CIFAR-10",
          imageCaption: "Measured test accuracy across the 20-epoch Dense MLP baseline and the controlled 15-epoch NN vs. CNN ablation (+20.85 pp)."
        },
        {
          heading: "Carrying spatial priors into domain detection benchmarks",
          paragraphs: [
            "The same geometric bottleneck drives real-world object detection work. Across my published IEEE studies, including egocentric hand detection (AICCSA 2025), driver behavior classification in DBNet (RAAICON 2025), tomato leaf pathology in TOM-YOLO (RAAICON 2025), and automated lumbar spine X-ray localization (ICCIT 2025), multi-scale spatial feature hierarchies determine whether small occluded targets survive downsampling."
          ]
        }
      ],
      relatedLinks: [
        { label: "NN vs CNN Experiment (GitHub)", url: "https://github.com/MH-SHUVO20/Mini-Project-Image-Classification-using-NN-vs-CNN" },
        { label: "IEEE Author Page", url: "https://ieeexplore.ieee.org/author/621212562613368" }
      ]
    }
  ],
};

window.PORTFOLIO_DATA = PORTFOLIO_DATA;
