/* Auto-generated from data/blog.json by scripts/sync_portfolio.py */
window.PORTFOLIO_BLOG = [
  {
    "slug": "nirovaai-bilingual-healthcare-rag",
    "title": "Architecting NirovaAI: Grounded Clinical Triage and Bilingual Health Guidance",
    "cat": "llm",
    "catLabel": "LLMs & RAG",
    "date": "Nov 2026",
    "isoDate": "2026-11-20",
    "readTime": "7 min read",
    "featured": true,
    "coverImage": "assets/img/blog/cover-nirovaai-rag.webp",
    "coverAlt": "Isometric glass clinical pulse layer linked to retrieval index stores via teal signal pathways",
    "coverCaption": "Architectural separation between structured XGBoost scoring planes, multimodal OCR parsing, and grounded reference retrieval inside NirovaAI.",
    "summary": "Separating deterministic XGBoost disease-risk models, Gemini Vision OCR, and grounded Bangladesh/WHO medical RAG inside a FastAPI and Azure Container Apps deployment.",
    "tags": [
      "FastAPI",
      "RAG",
      "XGBoost",
      "Gemini Vision",
      "MongoDB Atlas",
      "Redis",
      "Azure"
    ],
    "sections": [
      {
        "heading": "Keeping structured risk models separate from free-text generation",
        "paragraphs": [
          "Healthcare workflows break quickly when one prompt attempts risk prediction, lab extraction, and bilingual explanation at once. In NirovaAI, structured screening across 41+ disease workflows and dengue risk prediction stays inside dedicated ML scoring endpoints backed by XGBoost rather than free-form language generation.",
          "When a user uploads a printed lab report or skin image, Gemini Vision handles multimodal extraction first so downstream guidance receives explicit JSON fields instead of guessing numbers from conversation history."
        ]
      },
      {
        "heading": "Bilingual grounding against Bangladesh and WHO references",
        "paragraphs": [
          "Patients interacting in Bangla or English need medical explanations anchored in local public-health guidance. Retrieval queries fetch vetted chunks from Bangladesh and WHO clinical reference documents before generation begins, returning source context alongside streaming FastAPI responses.",
          "Separating retrieval indexing from patient session logs in MongoDB Atlas kept clinical knowledge updates independent of user timeline history and admin analytics."
        ],
        "image": "assets/img/projects/nirovaai-hero.png",
        "imageAlt": "Live NirovaAI web application showing bilingual Bangla and English header navigation and clinical workflow metrics",
        "imageCaption": "Production NirovaAI interface on nirovaai.app featuring bilingual Bangla/English navigation, 41+ modeled conditions, and dengue screening.",
        "code": "POST /api/triage/assess\n  ├── 1. Structured ML scoring (XGBoost dengue & risk models)\n  ├── 2. Optional multimodal OCR / skin parsing (Gemini Vision)\n  └── 3. Grounded RAG synthesis (BD & WHO corpus -> BN/EN reply)"
      },
      {
        "heading": "Caching, containers, and reproducible deployment",
        "paragraphs": [
          "Repeated reference lookups and frequent risk queries go through Redis caching to cut redundant FastAPI work during bursts. The React frontend and FastAPI backend build into Docker images managed via Azure Bicep templates and automated GitHub Actions workflows for Azure Container Apps."
        ]
      }
    ],
    "relatedLinks": [
      {
        "label": "Open Live App (nirovaai.app)",
        "url": "https://nirovaai.app"
      },
      {
        "label": "Source Repository (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Nirova-Ai"
      }
    ]
  },
  {
    "slug": "multi-scale-yolo-five-ieee-vision-papers",
    "title": "Multi-Scale Object Detection Lessons Across Five Published IEEE Vision Studies",
    "cat": "cv",
    "catLabel": "Computer Vision",
    "date": "Nov 2026",
    "isoDate": "2026-11-12",
    "readTime": "7 min read",
    "featured": false,
    "coverImage": "assets/img/blog/cover-yolo-vision.webp",
    "coverAlt": "Triptych computer vision composition framing a green botanical leaf, highway lens light trails, and lumbar spine radiograph inside teal detection reticles",
    "coverCaption": "Applying YOLO backbones across agricultural foliage pathology, multi-class highway traffic, and lumbar vertebral localization.",
    "summary": "Field engineering lessons from five 2025 IEEE Computer Vision papers covering egocentric hand detection (AICCSA), road vehicles (ECCE), DBNet and TOM-YOLO (RAAICON), and lumbar spine X-rays (ICCIT).",
    "tags": [
      "YOLOv11",
      "YOLOv12",
      "PyTorch",
      "OpenCV",
      "IEEE Research",
      "Object Detection"
    ],
    "sections": [
      {
        "heading": "Why default detector presets fail outside natural photo benchmarks",
        "paragraphs": [
          "Stock YOLO configurations tuned for MS-COCO struggle when domain targets violate standard scale and contrast priors. Across my five 2025 IEEE Computer Vision conference publications, the failure patterns differed sharply by modality: rapid hand self-occlusion in first-person egocentric frames (AICCSA 2025), dense heterogeneous South Asian traffic in on-road vehicle detection (ECCE 2025), and narrow fine-grained lesions on closely overlapping leaves in TOM-YOLO (RAAICON 2025).",
          "In medical imaging such as automatic lumbar spine level detection on X-ray scans (ICCIT 2025) or automated cabin distraction recognition in DBNet (RAAICON 2025), preserving multi-scale spatial cues across neck fusion layers mattered far more than stacking extra parameters."
        ]
      },
      {
        "heading": "Matching augmentation and receptive fields to target geometry",
        "paragraphs": [
          "Blindly applying aggressive mosaic mixing or heavy hue jitter hurts structured domains: rotating radiographic spine views upside down breaks anatomical level order, while extreme color distortion masks early fungal leaf yellowing in TOM-YOLO. Constraining augmentations per dataset and comparing YOLOv8, YOLOv10, YOLOv11, and YOLOv12 under matched Precision, Recall, F1, and mAP tables isolated real backbone improvements from lucky random seeds."
        ],
        "code": "# Per-domain adaptation checklist across published vision studies\nDomain Matrix:\n  ├── Hands (AICCSA 2025)    -> Motion blur & hand occlusion\n  ├── Vehicles (ECCE 2025)   -> Multi-scale anchors (rickshaw-truck)\n  ├── DBNet (RAAICON 2025)   -> Fine posture & distraction cues\n  ├── TOM-YOLO (RAAICON)     -> Small-lesion neck features (YOLOv12)\n  └── Lumbar Spine (ICCIT)   -> Contrast & anatomical order"
      },
      {
        "heading": "Transferring academic rigor into recyclable waste and production APIs",
        "paragraphs": [
          "Extending these same discipline checks into MS-YOLOv12 for real-time recyclable waste classification (IEEE FET 2026) and real-time Bangladeshi Taka note microservices reinforced one principle: reliable computer vision starts with domain-faithful augmentation policies and class-by-class error inspection rather than swapping model checkpoints at random."
        ]
      }
    ],
    "relatedLinks": [
      {
        "label": "Egocentric Hands (IEEE AICCSA)",
        "url": "https://ieeexplore.ieee.org/document/11315447"
      },
      {
        "label": "Driver Behavior DBNet (IEEE RAAICON)",
        "url": "https://ieeexplore.ieee.org/abstract/document/11502532"
      },
      {
        "label": "Tomato Disease TOM-YOLO (IEEE RAAICON)",
        "url": "https://ieeexplore.ieee.org/abstract/document/11502039"
      },
      {
        "label": "Lumbar Spine YOLOv11 (IEEE ICCIT)",
        "url": "https://ieeexplore.ieee.org/abstract/document/11491805"
      }
    ]
  },
  {
    "slug": "auditable-hybrid-ensembles-nested-cv-research",
    "title": "Auditable Hybrid Ensembles and Nested Cross-Validation for Clinical and SCADA Signals",
    "cat": "research",
    "catLabel": "Benchmarks & Research",
    "date": "Nov 2026",
    "isoDate": "2026-11-04",
    "readTime": "6 min read",
    "featured": false,
    "coverImage": "assets/img/blog/cover-nested-cv.webp",
    "coverAlt": "Layered translucent nested calibration plates intersecting emerald, teal, and amber continuous curves over a dot grid",
    "coverCaption": "Nested outer/inner validation loops keep feature selection and threshold tuning isolated from generalization reporting.",
    "summary": "Why hybrid feature selection, domain-motivated clinical features, and nested validation prevent data leakage across accepted ECCT 2026 studies and tabular benchmarks.",
    "tags": [
      "Nested CV",
      "Scikit-learn",
      "XGBoost",
      "Explainable AI",
      "SCADA",
      "Feature Selection"
    ],
    "sections": [
      {
        "heading": "Where single-split pipelines silently leak test distribution stats",
        "paragraphs": [
          "Tabular datasets in clinical screening and industrial SCADA monitoring rarely scale to millions of rows. Running global feature selection or scaler fitting before cross-validation inflates validation accuracy even when every classifier looks conservative on paper.",
          "Across two accepted ECCT 2026 first-author studies under consideration for Taylor & Francis book chapters, SoftSense-HFS for SCADA time-series phosphate estimation and an explainable hybrid ensemble for breast cancer malignancy prediction, keeping feature selection and model tuning strictly inside inner loops preserved clean outer-fold evaluation."
        ]
      },
      {
        "heading": "Pairing feature engineering and regularization with interpretable baselines",
        "paragraphs": [
          "Complex hybrid ensembles only justify their complexity when they decisively clear lean linear and tree baselines. In earlier regression and classification benchmarks across 20,640 California Housing records and 7,043 IBM Telco churn records, comparing regularized Lasso (R2=0.5816, RMSE=0.7404 with Population shrunk to zero) and Random Forest (~80% accuracy, ~0.84 ROC-AUC) exposed which engineered features genuinely carried predictive signal."
        ],
        "code": "Nested Validation Boundary:\n  ├── Outer Fold k (held out strictly for unbiased evaluation)\n  └── Inner Loop (training partition only)\n        ├── Fit scaler / SMOTE / imputer inside inner-train\n        ├── Hybrid Feature Selection & clinical feature rank\n        └── Tune config -> freeze before outer evaluation"
      },
      {
        "heading": "Explainability as a debugging contract across security and medicine",
        "paragraphs": [
          "Both clinical stakeholders and industrial SCADA operators refuse black-box point estimates without attribution, a pattern shared with our IEEE FET 2026 study on adaptive explainable network threat detection. Auditing top drivers per fold quickly catches proxy leakage before deployment."
        ]
      }
    ],
    "relatedLinks": [
      {
        "label": "IEEE Xplore Author Profile",
        "url": "https://ieeexplore.ieee.org/author/621212562613368"
      },
      {
        "label": "Google Scholar Publications",
        "url": "https://scholar.google.com/citations?user=yZ4wglYAAAAJ&hl=en"
      }
    ]
  },
  {
    "slug": "deterministic-guardrails-agentic-workflows",
    "title": "Choosing Between Agent Routers, LangGraph State, and Lookup Tables",
    "cat": "llm",
    "catLabel": "LLMs & RAG",
    "date": "Oct 2026",
    "isoDate": "2026-10-18",
    "readTime": "6 min read",
    "featured": false,
    "coverImage": "assets/img/blog/cover-agentic-guardrails.webp",
    "coverAlt": "Translucent routing prism directing teal circuit rails toward locked lookup storage blocks and state graph nodes",
    "coverCaption": "Isolating fixed rules and fee math in deterministic modules while reserving LLM inference for intent and synthesis.",
    "summary": "Design boundaries learned while building Amar Passport AI Agent, multi-tool SQL agents in LangGraph, and multi-tenant Supabase/pgvector automations.",
    "tags": [
      "LangGraph",
      "LangChain",
      "CrewAI",
      "n8n",
      "pgvector",
      "Groq"
    ],
    "sections": [
      {
        "heading": "Never ask an LLM to recall volatile fee schedules",
        "paragraphs": [
          "During development of the Amar Passport AI Agent on CrewAI and Meta-Llama-4-Scout-17B via Groq, fee calculation for Bangladesh e-passports exposed a classic failure mode: language models confuse page counts, validity years, and urgent delivery surcharges across applicant ages.",
          "The fix was isolating policy rules and fee arithmetic cleanly. Policy Guardian validates applicant age against e-passport validity constraints, while the Fee Calculator reads a deterministic 2026 BDT schedule rather than computing numbers from parametric memory. All 5 validation scenarios across minor and senior edge cases passed without fee drift."
        ]
      },
      {
        "heading": "When SQL routing needs explicit schema boundaries",
        "paragraphs": [
          "In multi-tool-ai-agent-bd, user prompts span separate SQLite datasets and live web queries. Putting explicit schema descriptions and LangGraph state transitions around SQL tool invocation prevented the agent from mixing columns across unrelated tables.",
          "Across client work at Infinoz.com using n8n, Supabase, and pgvector, enforcing tenant isolation at query metadata level played the same role: multi-domain chatbots scale safely only when retrieval filters guarantee client boundaries before prompt construction."
        ]
      }
    ],
    "relatedLinks": [
      {
        "label": "Multi-Tool Agent (GitHub)",
        "url": "https://github.com/MH-SHUVO20/multi-tool-ai-agent-bd"
      },
      {
        "label": "Amar Passport Agent (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Amar-Passport-AI-Agent"
      }
    ]
  },
  {
    "slug": "bert-finetuning-vs-tfidf-embeddings-benchmarks",
    "title": "Fine-Tuning BERT vs. TF-IDF, Word2Vec, and Frozen Embeddings",
    "cat": "llm",
    "catLabel": "LLMs & RAG",
    "date": "Oct 2026",
    "isoDate": "2026-10-02",
    "readTime": "6 min read",
    "featured": false,
    "coverImage": "assets/img/blog/cover-bert-nlp.webp",
    "coverAlt": "Sequence tokens rendered as slate glass columns connected by luminous teal self-attention arcs converging on a warm amber span token",
    "coverCaption": "Attention span alignment in fine-tuned transformers compared against sparse n-grams and static word vectors.",
    "summary": "Benchmark notes across SQuAD v1.1 extractive QA (71.15% Exact Match, 80.97% F1) and a four-way 50,000-review IMDB sentiment study comparing CPU baselines with PyTorch Transformers.",
    "tags": [
      "BERT",
      "HuggingFace",
      "PyTorch",
      "Scikit-learn",
      "Word2Vec",
      "SQuAD v1.1"
    ],
    "sections": [
      {
        "heading": "What changes across the four NLP representation tiers",
        "paragraphs": [
          "Teams often reach directly for a transformer before checking whether simpler bag-of-words features solve 90% of a classification workload. Benchmarking 50,000 IMDB movie reviews across four regimes clarified the compute-vs-representation boundary: TF-IDF paired with Logistic Regression trains in roughly 2 to 5 minutes on CPU alone, making it a strong production sanity check.",
          "Moving through averaged Word2Vec embeddings (dim=100, window=5) and frozen bert-base-uncased [CLS] features showed why static or unadapted representations plateau under negation and sarcasm. Unlocking the full backbone via end-to-end fine-tuning (2 epochs, AdamW lr=2e-5) resolved context-dependent sentiment phrasing cleanly and achieved the top accuracy and F1 score across all four setups."
        ]
      },
      {
        "heading": "Subword offset mapping in extractive SQuAD v1.1 Question Answering",
        "paragraphs": [
          "Unlike sequence classification, extractive QA adds a subtle bookkeeping pitfall: WordPiece splits words inconsistently between raw character offsets and transformer tokens. Tracking explicit offset mapping alongside AdamW linear learning-rate scheduling let bert-base-uncased recover clean answer spans on SQuAD v1.1 validation at 71.15% Exact Match and 80.97% F1."
        ],
        "image": "assets/img/blog/fig-bert-benchmarks.webp",
        "imageAlt": "Benchmark comparison card displaying 71.15% Exact Match and 80.97% F1 on SQuAD v1.1 alongside the four-tier 50K IMDB sentiment matrix",
        "imageCaption": "Validation performance measured on SQuAD v1.1 span extraction paired with the four IMDB sentiment training regimes.",
        "code": "# Extractive QA span recovery with offset alignment\ninputs = tokenizer(\n    question, context,\n    return_offsets_mapping=True, truncation=\"only_second\"\n)\nstart_idx, end_idx = argmax(start_logits), argmax(end_logits)\nchar_start, _ = inputs[\"offset_mapping\"][start_idx]\n_, char_end   = inputs[\"offset_mapping\"][end_idx]\nspan = context[char_start:char_end]  # 71.15% EM, 80.97% F1"
      }
    ],
    "relatedLinks": [
      {
        "label": "BERT SQuAD QA (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Fine-Tuning-Transformer-Models-for-Question-Answering"
      },
      {
        "label": "50K IMDB Benchmark (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Sentiment-Analysis-on-IMDB-Movie-Reviews"
      }
    ]
  },
  {
    "slug": "yolov11-currency-detection-fastapi",
    "title": "Shipping Custom YOLOv11 Bangladeshi Currency Detection Behind FastAPI and Redis",
    "cat": "cv",
    "catLabel": "Computer Vision",
    "date": "Sep 2026",
    "isoDate": "2026-09-14",
    "readTime": "6 min read",
    "featured": false,
    "coverImage": "assets/img/blog/cover-currency-yolo.webp",
    "coverAlt": "Matte black camera lens framed above fanned teal and gold engraved currency paper patterns inside cyan detection brackets",
    "coverCaption": "Packaging custom-trained 11-class Bangladeshi Taka YOLOv11n inference behind Redis-cached FastAPI endpoints.",
    "summary": "Training notes from 1,490 annotated images across 11 Taka denominations (97.16% mAP@0.50 at epoch 54) and packaging inference in Docker Compose.",
    "tags": [
      "YOLOv11",
      "Ultralytics",
      "FastAPI",
      "Redis",
      "Docker",
      "PyTorch"
    ],
    "sections": [
      {
        "heading": "Training compact weights across 11 currency denominations",
        "paragraphs": [
          "Starting from COCO-pretrained YOLOv11n (~2.6M parameters), I annotated roughly 1,490 images covering 11 Bangladeshi Taka note and coin denominations in Roboflow and trained for 100 epochs on an NVIDIA T4 GPU.",
          "Validation progression climbed from 48% mAP at epoch 1 to a best checkpoint of 97.16% mAP@0.50 at epoch 54, with 7 of the 11 classes reaching 100% detection accuracy. Testing afterward on 40 unannotated mobile camera photos verified behavior under uneven real-world lighting and angles."
        ]
      },
      {
        "heading": "Serving FastAPI inference with Redis caching and Swagger docs",
        "paragraphs": [
          "A trained PyTorch weight file is not an application until clients can call it predictably. Wrapping the detector in a FastAPI microservice exposed interactive OpenAPI documentation at /docs on Render, while pairing the service with Redis caching inside Docker Compose kept repeated requests fast and deployment single-command reproducible."
        ],
        "code": "POST /predict\n  ├── Compute frame/upload hash -> check Redis response cache\n  ├── On miss: run YOLOv11n PyTorch weights (~2.6M params)\n  └── Return class boxes, confidences, and formatted denominations"
      }
    ],
    "relatedLinks": [
      {
        "label": "Live API Docs (Swagger UI)",
        "url": "https://bangladeshi-taka-note-detection-api.onrender.com/docs"
      },
      {
        "label": "API Repository (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Bangladeshi_taka_note_detection_api"
      },
      {
        "label": "Training Repository (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Bangladeshi_Taka_Note_Detection_Using_YOLOv11"
      }
    ]
  },
  {
    "slug": "spatial-convolutions-vs-flattened-mlp-cifar10",
    "title": "Why Spatial Convolutions Outperformed Flattened MLPs by 20.85 Points on CIFAR-10",
    "cat": "research",
    "catLabel": "Benchmarks & Research",
    "date": "Aug 2026",
    "isoDate": "2026-08-22",
    "readTime": "5 min read",
    "featured": false,
    "coverImage": "assets/img/blog/cover-cnn-vs-mlp.webp",
    "coverAlt": "Isometric 3-channel input patch with a highlighted 3x3 sliding convolution kernel projecting feature planes above a flattened 1D ribbon",
    "coverCaption": "Local 3x3 convolutional kernels preserve 2D edge adjacency instead of severing pixel neighborhoods in a 3,072-element flattened vector.",
    "summary": "Controlled CIFAR-10 ablation measurements (48.27% Dense NN vs 69.12% CNN) and how inductive spatial priors carry over into YOLO detection papers.",
    "tags": [
      "CNN",
      "PyTorch",
      "TensorFlow",
      "YOLO",
      "IEEE Research"
    ],
    "sections": [
      {
        "heading": "Controlled baseline: same optimizer, batch size, and epochs",
        "paragraphs": [
          "On CIFAR-10, a 4-layer Dense MLP (512-256-128-64 with Batch Normalization and Dropout) topped out at 48.14% test accuracy. To isolate the cost of flattening 32x32x3 pixels into a 3,072-value vector, I ran a controlled comparison against a 3-block Conv2D/MaxPooling CNN using identical training hyperparameters: Adam, 15 epochs, batch size 64, and a 20% validation split.",
          "Under the exact same budget, the Dense NN finished at 48.27% while the CNN reached 69.12%, a +20.85 percentage-point improvement using fewer parameters because local convolutional kernels preserve 2D edge and texture adjacency."
        ],
        "image": "assets/img/blog/fig-cifar10-accuracy.webp",
        "imageAlt": "Horizontal bar chart showing 48.14% Dense MLP, 48.27% controlled Dense NN, and 69.12% 3-block CNN accuracy on CIFAR-10",
        "imageCaption": "Measured test accuracy across the 20-epoch Dense MLP baseline and the controlled 15-epoch NN vs. CNN ablation (+20.85 pp)."
      },
      {
        "heading": "Carrying spatial priors into domain detection benchmarks",
        "paragraphs": [
          "The same geometric bottleneck drives real-world object detection work. Across my published IEEE studies, including egocentric hand detection (AICCSA 2025), driver behavior classification in DBNet (RAAICON 2025), tomato leaf pathology in TOM-YOLO (RAAICON 2025), and automated lumbar spine X-ray localization (ICCIT 2025), multi-scale spatial feature hierarchies determine whether small occluded targets survive downsampling."
        ]
      }
    ],
    "relatedLinks": [
      {
        "label": "NN vs CNN Experiment (GitHub)",
        "url": "https://github.com/MH-SHUVO20/Mini-Project-Image-Classification-using-NN-vs-CNN"
      },
      {
        "label": "IEEE Author Page",
        "url": "https://ieeexplore.ieee.org/author/621212562613368"
      }
    ]
  }
];
