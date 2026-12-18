export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location?: string;
  status?: string;
  summary: string;
  highlights: string[];
}

export interface ExpertiseGroup {
  title: string;
  summary: string;
  items: string[];
}

export const PROFILE = {
  brand: "14K",
  tagline: "Data. Intelligence. Engineering.",
  name: "Akbar Dwi Kurniawan",
  headline: "Data Science · Machine Learning · AI Engineering",
  location: "Surabaya, Indonesia",
  email: "akbar2kurnia1@gmail.com",
  github: "https://github.com/14kadk",
  linkedin: "https://www.linkedin.com/in/akbar2kurnia1/",
  personalStatement:
    "I believe meaningful solutions begin with understanding the problem — then turning data, experimentation, and engineering into something that works as well as it looks.",
  aboutParagraphs: [
    "My background in geophysical engineering shaped the way I approach complex problems: through curiosity, analytical thinking, and evidence.",
    "With experience spanning scientific research and financial services, I bring together technical understanding and business perspective in my work with data and artificial intelligence.",
    "My current focus lies at the intersection of data science, machine learning, and AI engineering — exploring not only how models learn, but also how they can be optimized, deployed, monitored, and transformed into reliable solutions.",
    "Through 14K, I document this journey of turning ideas, experiments, and engineering into meaningful applications.",
  ],
  languages: [
    { language: "Indonesian", level: "Native" },
    {
      language: "English",
      level: "Advanced spoken and written proficiency (TOEFL ITP: 527)",
    },
  ],
} as const;

export const TIMELINE: TimelineEntry[] = [
  {
    period: "Jun 2026 – Present",
    role: "Data Science & Machine Learning Bootcamp",
    organization: "Dibimbing.id",
    status: "Ongoing",
    summary:
      "Intensive hands-on training across Python, SQL, statistical analysis, classical ML, deep learning, NLP, Generative AI, and MLOps engineering workflows.",
    highlights: [
      "Built end-to-end model lifecycles covering experiment tracking, quality gates, model registries, and monitoring.",
      "Completed applied prototypes in hybrid RAG, LoRA + ONNX quantization, custom YOLOv8 detection, and drift analysis.",
    ],
  },
  {
    period: "Sep 2025 – Nov 2025",
    role: "Emerging Leaders Development Intern",
    organization: "PT Bank Mandiri (Persero) Tbk. — My Digital Academy",
    location: "Surabaya, Indonesia",
    summary:
      "Supported market analysis, KPI monitoring, and operational improvement initiatives across branch banking products.",
    highlights: [
      "Conducted branch and market analysis including territory mapping and local business potential assessment.",
      "Collaborated with cross-functional teams to identify process gaps and present business improvement proposals to management.",
    ],
  },
  {
    period: "Nov 2022 – May 2023",
    role: "Research Intern",
    organization:
      "Center for Mineral, Coal, and Geothermal Resources (PSDMBP), Ministry of Energy and Mineral Resources",
    location: "Indonesia",
    summary:
      "Contributed to quantitative subsurface research, dataset collection, and multidisciplinary technical reporting.",
    highlights: [
      "Processed laboratory measurements and field datasets for quantitative geophysical interpretation.",
      "Collaborated with multidisciplinary research teams on technical documentation and reporting.",
    ],
  },
  {
    period: "Aug 2019 – Sep 2023",
    role: "Bachelor of Engineering in Geophysical Engineering",
    organization: "Institut Teknologi Sepuluh Nopember (ITS)",
    location: "Surabaya, Indonesia",
    summary: "Graduated Cum Laude with GPA 3.68 / 4.00.",
    highlights: [
      "Head of Media and Information Department, Himpunan Mahasiswa Teknik Geofisika ITS (Jan – Dec 2022), leading a 10-member team.",
    ],
  },
];

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    title: "Data Science & Analytics",
    summary:
      "Structured exploration, statistical rigor, and feature engineering for tabular and temporal datasets.",
    items: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Statistics",
      "EDA",
      "Visualization",
      "Feature Engineering",
    ],
  },
  {
    title: "Machine Learning",
    summary:
      "Interpretable classical modeling, chronological validation, and disciplined error analysis.",
    items: [
      "scikit-learn",
      "SHAP",
      "LIME",
      "Regression",
      "Classification",
      "Forecasting",
      "Evaluation",
    ],
  },
  {
    title: "Deep Learning & Computer Vision",
    summary:
      "Custom object detection pipelines, dataset auditing, and spatial evaluation.",
    items: ["CNN", "YOLOv8", "PyTorch", "OpenCV"],
  },
  {
    title: "NLP & Model Optimization",
    summary:
      "Parameter-efficient fine-tuning and quantized CPU inference benchmarking.",
    items: ["DistilBERT", "LoRA", "PEFT", "ONNX Runtime", "INT8 Quantization"],
  },
  {
    title: "Generative AI",
    summary:
      "Context-grounded retrieval architectures, hybrid fusion, and prompt guardrails.",
    items: [
      "LangGraph",
      "LangChain",
      "Embeddings",
      "ChromaDB",
      "BM25",
      "RAG",
      "LLM APIs",
      "Prompt Engineering",
    ],
  },
  {
    title: "MLOps & Observability",
    summary:
      "Reproducible tracking, quality gates, model registries, API serving, and drift detection.",
    items: [
      "MLflow",
      "FastAPI",
      "Docker Compose",
      "Prometheus",
      "Grafana",
      "Evidently AI",
    ],
  },
];
