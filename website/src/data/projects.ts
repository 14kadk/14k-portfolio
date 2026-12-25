export type ProjectCategory =
  | "All"
  | "MLOps"
  | "Machine Learning"
  | "AI Engineering"
  | "Generative AI"
  | "NLP"
  | "Computer Vision"
  | "Data Science";

export type DemoStatus = "interactive-ready" | "case-study-only";

export interface ProjectMetric {
  label: string;
  value: string;
  unit?: string;
  provenance: string;
}

export interface ProjectVisual {
  path: string;
  caption: string;
  origin: string;
  source: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  shortTitle: string;
  context: string;
  year: number;
  featured: boolean;
  categories: Exclude<ProjectCategory, "All">[];
  summary: string;
  problem: string;
  approach: string;
  contributions: string[];
  stack: string[];
  metrics: ProjectMetric[];
  limitations: string[];
  visuals: ProjectVisual[];
  repositoryUrl: string | null;
  demoStatus: DemoStatus;
  demoPath: string | null;
  demoTitle?: string;
  demoDescription?: string;
  sourceProvenance: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "MLOps",
  "Machine Learning",
  "AI Engineering",
  "Generative AI",
  "NLP",
  "Computer Vision",
  "Data Science",
];

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "house-prices-mlops",
    title: "House Prices MLOps Platform",
    shortTitle: "House Prices MLOps",
    context: "End-to-End ML Engineering",
    year: 2026,
    featured: true,
    categories: ["MLOps", "Machine Learning", "AI Engineering"],
    summary:
      "An end-to-end residential sale price prediction system structured around a reproducible model lifecycle: domain-aware preprocessing, MLflow experiment tracking, strict quality gates, versioned promotion/rollback, FastAPI serving, Prometheus/Grafana observability, and statistical drift analysis.",
    problem:
      "Notebook-only regression models lack reproducibility, contract enforcement, safe version transitions, and operational visibility. Estimating residential sale prices across 79 heterogeneous structural and neighborhood features requires consistent structural-missing imputation, target skew handling, and automated promotion safeguards.",
    approach:
      "Built a modular scikit-learn pipeline with a custom HouseDataImputer for structural missingness (e.g., absent basements, garages, pools) and a log1p-transformed HistGradientBoostingRegressor. Enforced acceptance thresholds (MAE <= 17,000, RMSE <= 30,000, R² >= 0.89) before registering candidates in MLflow, packaged the champion v3 skops artifact for FastAPI serving, monitored API & container metrics with Prometheus/Grafana, and evaluated simulated feature drift with PSI and Bonferroni-corrected KS/Chi-square tests.",
    contributions: [
      "Engineered a domain-aware preprocessing pipeline (HouseDataImputer + ColumnTransformer) handling structural missing values separately from missing-at-random features across 79 predictors.",
      "Compared Ridge, Random Forest, and HistGradientBoostingRegressor (with and without log1p target transformation) in MLflow; tuned the champion to version 3 (MAE 15,301.49, RMSE 26,254.11, R² 0.9101).",
      "Implemented automated quality-gate enforcement and MLflow champion alias promotion/rollback workflows with immutable deployment bundle packaging.",
      "Built a FastAPI prediction service exposing /health, /model-info, /predict, and /metrics with 79-feature input validation, structured JSONL logging, and 5/5 passing smoke tests.",
      "Orchestrated containerized serving with Docker Compose (FastAPI, Prometheus, Grafana, cAdvisor) and implemented a 7-feature PSI + Bonferroni-corrected KS/Chi-square drift simulator.",
    ],
    stack: [
      "Python 3.11",
      "scikit-learn",
      "skops",
      "MLflow",
      "FastAPI",
      "Docker Compose",
      "Prometheus",
      "Grafana",
      "SciPy",
    ],
    metrics: [
      {
        label: "Champion v3 MAE",
        value: "$15,301.49",
        provenance: "20% local validation split (hgb_tuning_comparison.csv, Trial 4)",
      },
      {
        label: "Champion v3 RMSE",
        value: "$26,254.11",
        provenance: "20% local validation split (hgb_tuning_comparison.csv, Trial 4)",
      },
      {
        label: "Champion v3 R²",
        value: "0.9101",
        provenance: "20% local validation split (hgb_tuning_comparison.csv, Trial 4)",
      },
      {
        label: "Baseline Candidate v1 MAE",
        value: "$15,645.26",
        provenance: "mlflow_model_comparison.csv (HistGradientBoosting Log Target)",
      },
      {
        label: "API Smoke Tests",
        value: "5 / 5 Passed",
        provenance: "scripts/smoke_test.py verified against champion v3",
      },
      {
        label: "Simulated Drift Detection",
        value: "5 / 7 High PSI",
        provenance: "drift_summary.json (6/7 significant tests after Bonferroni correction)",
      },
    ],
    limitations: [
      "Validation metrics reflect the 20% local holdout split of Kaggle train.csv (292 rows), not hidden competition test labels.",
      "Data drift evaluation uses controlled synthetic perturbations (439 simulated rows vs 1,021 reference rows), not observed live production traffic.",
      "In Docker Desktop/WSL2, cAdvisor reports aggregate cgroup CPU/memory rather than isolated per-container measurements.",
      "Public web demo exposes only the champion inference contract (/health, /model-info, /predict); registry admin and monitoring endpoints remain internal.",
    ],
    visuals: [
      {
        path: "/projects/house-prices/04-mlflow-experiment.png",
        caption:
          "MLflow experiment runs comparing candidate regression pipelines, metrics, and registered model versions.",
        origin: "original repository screenshot",
        source: "docs/screenshots/04-mlflow-experiment.png",
      },
      {
        path: "/projects/house-prices/12-grafana-overview.png",
        caption:
          "Grafana monitoring dashboard tracking API request rate, p95 latency, prediction outcomes, and aggregate container resources.",
        origin: "original repository screenshot",
        source: "docs/screenshots/12-grafana-overview.png",
      },
      {
        path: "/projects/house-prices/11-prometheus-targets.png",
        caption:
          "Prometheus scrape targets verifying healthy /metrics collection from house-price-api and cAdvisor.",
        origin: "original repository screenshot",
        source: "docs/screenshots/11-prometheus-targets.png",
      },
      {
        path: "/projects/house-prices/08a-api-health.png",
        caption:
          "FastAPI /health endpoint verifying loaded champion model version 3 and run identifier.",
        origin: "original repository screenshot",
        source: "docs/screenshots/08a-api-health.png",
      },
      {
        path: "/projects/house-prices/08b-api-model-info.png",
        caption:
          "FastAPI /model-info endpoint returning registered model name, champion alias, version, and run_id.",
        origin: "original repository screenshot",
        source: "docs/screenshots/08b-api-model-info.png",
      },
    ],
    repositoryUrl: "https://github.com/14kadk/assignment-47-house-prices-mlops",
    demoStatus: "interactive-ready",
    demoPath: "/playground/house-prices",
    demoTitle: "House Prices MLOps",
    demoDescription: "Customize property characteristics in an interactive 3D preview and estimate a house price with a trained machine learning model.",
    sourceProvenance:
      "Verified against repository source, reports/mlflow_model_comparison.csv, hgb_tuning_comparison.csv, drift_summary.json, and packaged model.skops.",
  },
  {
    slug: "tnjuk-rag",
    title: "TNJUK — RAG-Based Public Transportation Assistant",
    shortTitle: "TNJUK Hybrid RAG",
    context: "Retrieval-Augmented Generation",
    year: 2026,
    featured: false,
    categories: ["Generative AI", "AI Engineering", "NLP"],
    summary:
      "An Indonesian-first public transportation assistant that uses contextual hybrid retrieval, traceable evidence, and resilient LLM generation to help Jakarta commuters understand transit guidance.",
    problem:
      "General-purpose LLMs frequently hallucinate local transit fares, corridor rules, and ticketing policies. Answering Indonesian commuter queries reliably requires hybrid retrieval that captures both semantic phrasing and exact transit terminology, plus explicit abstention when context is missing.",
    approach:
      "Built and evaluated a contextualized corpus, comparing MiniLM, multilingual E5 and BM25. Selected E5 + contextual BM25 with weighted RRF on development data, verified on a held-out test set, and added targeted source updates and grounded generation with exact quote selection.",
    contributions: [
      "Validated the original 81 chunks and created a separate 83-chunk release corpus with targeted source checks and a recorded SH2 tariff conflict.",
      "Benchmarked 11 retrieval configurations, selected Hybrid E5 contextual using development evidence coverage, and retrieved all evidence for 12/12 held-out answerable questions at k=3 (V1: 8/12).",
      "Evaluated 22 generation scenarios across answerable, unavailable-information, out-of-domain, injection and basic follow-up cases; all completed with matching response status.",
      "Verified two Gemini HTTP 503 cases successfully fell back to Groq; implemented exact quote selection and citation validation, preserving uncertainty for unsupported details.",
      "Built a public-facing playground with contextual BM25, optional local browser E5 and actual retrieval traces, plus source references and response limitations.",
    ],
    stack: ["Python", "Multilingual E5", "BM25", "RRF", "Gemini", "Groq", "Next.js", "TypeScript", "Three.js"],
    metrics: [
      { label: "All Evidence @3", value: "100%", provenance: "12/12 held-out answerable questions, frozen 81-chunk corpus; not answer accuracy." },
      { label: "V1 → V2 All Evidence", value: "66.7 → 100", unit: "%", provenance: "Same held-out set and k=3; +33.33 percentage points." },
      { label: "Generation status match", value: "22/22", provenance: "Notebook release-corpus status evaluation; semantic answer review has remaining limitations." },
      { label: "Release chunks", value: "83", provenance: "81 original chunks plus two supplemental records; one original chunk modified in release." },
      { label: "MRR @3", value: "0.9167", provenance: "Held-out hybrid E5 contextual retrieval on frozen corpus." },
      { label: "Provider fallbacks", value: "2/2", provenance: "Gemini HTTP 503 followed by successful Groq validation, generation_review.json." },
    ],
    limitations: [
      "Small held-out evaluation (12 answerable tests) and non-independent curated evidence labels; 100% evidence retrieval is not answer accuracy.",
      "Release corpus includes targeted updates, not a comprehensive source audit. No live schedules, real-time fares or optimal route engine.",
      "Quote validation verifies the reference and excerpt, not semantic entailment. Manual review found incomplete qualifications and follow-up steps.",
      "Fast web mode uses contextual BM25. Experimental browser E5 uses quantized ONNX after a compatibility probe; notebook benchmark is not a measurement of the browser runtime.",
    ],
    visuals: [
      {
        path: "/projects/tnjuk/rag-architecture.png",
        caption:
          "Historical V1 reconstructed hybrid RAG pipeline illustrating document chunking, dense+sparse retrieval, weighted RRF, and grounded LLM response/abstention.",
        origin: "reconstructed diagram",
        source: "tnjuk-rag.ipynb cells 40–79, 96–109",
      },
    ],
    repositoryUrl: null,
    demoStatus: "interactive-ready",
    demoPath: "/playground/tnjuk",
    demoTitle: "TNJUK — Transit Assistant",
    demoDescription: "Ask about Jakarta’s public transportation, explore five transit modes, and inspect the evidence behind the AI assistant’s responses.",
    sourceProvenance: "Verified frozen retrieval summary and 22-scenario generation review from TNJUK V2 artifacts.",
  },
  {
    slug: "imdb-sentiment",
    title: "Efficient Sentiment Classification for Edge AI",
    shortTitle: "Edge Sentiment (LoRA + INT8)",
    context: "NLP & Model Optimization",
    year: 2026,
    featured: false,
    categories: ["NLP", "Machine Learning", "AI Engineering"],
    summary:
      "A resource-conscious sentiment classifier fine-tuning DistilBERT with LoRA adapters and benchmarking ONNX FP32 export and dynamic INT8 quantization to quantify accuracy, footprint, and CPU latency trade-offs.",
    problem:
      "Full fine-tuning and FP32 transformer serving impose prohibitive memory footprints and CPU latency for resource-constrained environments. Practical edge deployment requires shrinking model storage and speeding up CPU inference while preserving classification quality.",
    approach:
      "Deduplicated and stratified IMDB movie reviews (5,000 train / 1,000 validation / 1,000 test), fine-tuned DistilBERT with parameter-efficient LoRA adapters, tuned rank and learning rate, merged the winning adapter into base weights, exported to ONNX FP32, and applied dynamic INT8 quantization.",
    contributions: [
      "Cleaned duplicate and cross-split leakage from IMDB reviews and built stratified 5,000 / 1,000 / 1,000 train/val/test splits.",
      "Fine-tuned DistilBERT using LoRA, updating only 1.09% of total parameters while improving validation macro F1 from 0.831 to 0.848.",
      "Merged the selected LoRA adapter, exported to ONNX FP32, and applied dynamic INT8 quantization—cutting model size by 74.85% (255.55 MiB to 64.27 MiB).",
      "Evaluated INT8 vs FP32 on the 1,000-review held-out test set (84.2% vs 85.8% accuracy; 0.8419 INT8 macro F1).",
      "Benchmarked CPU inference across 200 reviews (3 runs): mean latency dropped from 168.803 ms (PyTorch FP32) and 132.746 ms (ONNX FP32) to 92.636 ms (ONNX INT8).",
    ],
    stack: [
      "Python",
      "PyTorch",
      "Transformers",
      "PEFT / LoRA",
      "ONNX Runtime",
      "scikit-learn",
      "Google Colab",
    ],
    metrics: [
      {
        label: "Trainable Parameters",
        value: "1.09%",
        provenance: "Selected LoRA configuration on DistilBERT",
      },
      {
        label: "ONNX Size Reduction",
        value: "74.85%",
        provenance: "255.55 MiB (FP32) → 64.27 MiB (INT8)",
      },
      {
        label: "INT8 Test Accuracy",
        value: "84.2%",
        provenance: "1,000 held-out test reviews (vs 85.8% FP32)",
      },
      {
        label: "INT8 CPU Latency",
        value: "92.64 ms",
        provenance: "Mean over 200-sample Colab CPU benchmark × 3 runs (vs 168.80 ms PyTorch FP32)",
      },
    ],
    limitations: [
      "CPU latency benchmark was measured in Google Colab rather than on physical edge hardware; PyTorch used one thread while ONNX Runtime thread counts were not explicitly matched.",
      "The 128-token sequence limit truncates longer movie reviews.",
      "Case study documented from notebook outputs; no public inference endpoint deployed.",
    ],
    visuals: [
      {
        path: "/projects/imdb/baseline-training-validation-loss.png",
        caption:
          "Baseline DistilBERT + LoRA training and validation loss across three epochs.",
        origin: "original notebook output",
        source: "imdb-sentiment.ipynb cell 95",
      },
      {
        path: "/projects/imdb/baseline-validation-confusion-matrix.png",
        caption:
          "Baseline validation confusion matrix on 1,000 reviews (before rank/LR tuning and INT8 export).",
        origin: "reconstructed from numeric output",
        source: "imdb-sentiment.ipynb cell 88",
      },
      {
        path: "/projects/imdb/review-length-distribution.png",
        caption:
          "Training split review word-count distribution informing the 128-token truncation boundary.",
        origin: "original notebook output",
        source: "imdb-sentiment.ipynb cell 20",
      },
      {
        path: "/projects/imdb/class-distribution.png",
        caption: "Balanced class distribution across the training review split.",
        origin: "original notebook output",
        source: "imdb-sentiment.ipynb cell 15",
      },
    ],
    repositoryUrl: null,
    demoStatus: "case-study-only",
    demoPath: null,
    sourceProvenance: "Audited from imdb-sentiment.ipynb saved code and cell outputs.",
  },
  {
    slug: "ppe-detection",
    title: "PPE Detection — Custom Object Detection with YOLOv8",
    shortTitle: "PPE Detection (YOLOv8)",
    context: "Computer Vision Experiment",
    year: 2026,
    featured: false,
    categories: ["Computer Vision", "AI Engineering"],
    summary:
      "A custom object detection study identifying construction workers, protective gear, and PPE violations across 11 classes, emphasizing dataset auditing, hyperparameter tuning, and ONNX export verification.",
    problem:
      "Automated visual PPE compliance monitoring faces severe class imbalance and small-object challenges—especially distinguishing absent equipment (e.g., no_boots, no_goggle) from worn gear in cluttered construction imagery.",
    approach:
      "Audited the 1,416-image Construction-PPE dataset, cleaned duplicate orphan annotations, trained a YOLOv8n baseline against three tuning variants, selected YOLOv8s on validation mAP50, evaluated held-out test metrics, and exported to ONNX for CPU consistency checks.",
    contributions: [
      "Audited 1,416 images across 11 classes, validated bounding-box integrity, and removed 10 verified duplicate orphan label files.",
      "Benchmarked YOLOv8n baseline against three tuning configurations varying capacity, input resolution, and learning rate.",
      "Selected YOLOv8s after validation mAP50 improved from 0.5719 to 0.5930.",
      "Evaluated on 141 held-out test images: 79.53% precision, 50.87% recall, 55.02% mAP50, and 27.56% mAP50–95.",
      "Exported the selected YOLOv8s weights to ONNX and verified prediction consistency against PyTorch on CPU.",
    ],
    stack: [
      "Python",
      "Ultralytics YOLOv8",
      "PyTorch",
      "OpenCV",
      "ONNX Runtime",
      "Google Colab",
    ],
    metrics: [
      {
        label: "Test Precision",
        value: "79.53%",
        provenance: "141 held-out test images (YOLOv8s)",
      },
      {
        label: "Test Recall",
        value: "50.87%",
        provenance: "141 held-out test images (YOLOv8s)",
      },
      {
        label: "Test mAP50",
        value: "55.02%",
        provenance: "141 held-out test images (val mAP50: 59.30%)",
      },
      {
        label: "Dataset Scale",
        value: "1,416 / 11",
        unit: "images / classes",
        provenance: "Construction-PPE audit (10 orphan label files removed)",
      },
    ],
    limitations: [
      "Violation classes remain difficult to detect reliably—no_boots achieved 0% test recall—making the model unsuitable as a standalone safety enforcement system.",
      "CPU latency comparison used a single image repeated 30 times, showing minimal PyTorch vs ONNX difference.",
      "Dataset photo prediction examples are withheld from public web display pending dataset image redistribution permissions; only evaluation plots are published.",
    ],
    visuals: [
      {
        path: "/projects/ppe/yolov8s-validation-pr-curve.png",
        caption:
          "Per-class precision-recall curves for the selected YOLOv8s validation run (0.593 mAP@0.5 overall).",
        origin: "original notebook output",
        source: "ppe-detection.ipynb cell 73, output 15",
      },
      {
        path: "/projects/ppe/yolov8s-validation-confusion-matrix.png",
        caption:
          "Object-detection confusion matrix highlighting strong Person/PPE detection versus weak violation-class recall.",
        origin: "original notebook output",
        source: "ppe-detection.ipynb cell 73, output 11",
      },
      {
        path: "/projects/ppe/yolov8s-training-results.png",
        caption:
          "Box, classification, and DFL loss curves alongside precision/recall/mAP progression for YOLOv8s.",
        origin: "original notebook output",
        source: "ppe-detection.ipynb cell 73, output 1",
      },
      {
        path: "/projects/ppe/class-distribution.png",
        caption: "Instance distribution across the 11 Construction-PPE classes.",
        origin: "original notebook output",
        source: "ppe-detection.ipynb cell 19",
      },
    ],
    repositoryUrl: null,
    demoStatus: "case-study-only",
    demoPath: null,
    sourceProvenance: "Audited from ppe-detection.ipynb saved code and cell outputs.",
  },
  {
    slug: "model-monitoring",
    title: "Bike Sharing — Model Monitoring & Drift Detection",
    shortTitle: "Model Monitoring & Drift",
    context: "MLOps Monitoring Experiment",
    year: 2026,
    featured: false,
    categories: ["MLOps", "Data Science", "Machine Learning"],
    summary:
      "A chronological post-deployment monitoring simulation investigating covariate shift, performance degradation, and potential concept drift in hourly bike-sharing demand regression.",
    problem:
      "Random train-test splits hide temporal distribution shift. When demand dynamics evolve year-over-year, teams must distinguish benign seasonal covariate changes from genuine model degradation and shifting feature-target relationships.",
    approach:
      "Trained and compared regression baselines chronologically on Jan–Oct 2011 data with Nov–Dec 2011 validation, simulated 2012 monthly production batches with Evidently AI comparing annual vs season-matched references, built a unified alert dashboard, and tested relationship shifts via HAC-robust interaction regression.",
    contributions: [
      "Enforced strict chronological validation (Jan–Oct 2011 train, Nov–Dec 2011 validation), selecting HistGradientBoostingRegressor (MAE 32.31, RMSE 49.65).",
      "Generated monthly Evidently AI data-drift reports across 2012 (8,734 observations), contrasting annual versus season-matched reference baselines.",
      "Built a consolidated monitoring dashboard combining feature drift share, MAE, RMSE, and threshold alerts (9/12 months with data drift; 12/12 months with performance alerts).",
      "Measured degradation from 2011 validation MAE 32.31 to 2012 simulated production MAE 92.37 (RMSE 49.65 to 128.38).",
      "Conducted year-interaction regression with HAC-robust standard errors (F = 22.582, p = 1.91e-128), uncovering statistical evidence consistent with potential concept drift.",
    ],
    stack: [
      "Python",
      "Pandas",
      "scikit-learn",
      "Evidently AI",
      "Statsmodels",
      "Matplotlib",
      "Google Colab",
    ],
    metrics: [
      {
        label: "2011 Validation MAE",
        value: "32.31",
        provenance: "Nov–Dec 2011 chronological validation split (RMSE: 49.65)",
      },
      {
        label: "2012 Simulated MAE",
        value: "92.37",
        provenance: "Historical 2012 simulated production stream (RMSE: 128.38)",
      },
      {
        label: "Monthly Drift / Perf Alerts",
        value: "9/12 · 12/12",
        provenance: "Evidently drift >= 50% (9 mos) & MAE > 1.2x baseline (12 mos)",
      },
      {
        label: "HAC Joint F-Stat",
        value: "22.582",
        provenance: "Year-interaction regression test (p = 1.91e-128)",
      },
    ],
    limitations: [
      "Historical 2012 data simulates a production feed offline rather than monitoring live user traffic.",
      "Annual-reference drift flags partly reflect normal seasonal variation compared with season-matched windows.",
      "HAC interaction evidence supports potential concept drift statistically without proving causal drivers.",
    ],
    visuals: [
      {
        path: "/projects/monitoring/consolidated-monitoring-dashboard.png",
        caption:
          "Consolidated 2012 monitoring overview pairing monthly MAE/RMSE trajectories with drift share and alert status.",
        origin: "original notebook output",
        source: "model-monitoring.ipynb cell 122",
      },
      {
        path: "/projects/monitoring/monthly-performance.png",
        caption:
          "Monthly 2012 MAE and RMSE plotted against 2011 validation baselines and the 1.2x alert threshold.",
        origin: "original notebook output",
        source: "model-monitoring.ipynb cell 114",
      },
      {
        path: "/projects/monitoring/monthly-data-drift.png",
        caption:
          "Monthly share of drifted features relative to the 50% dataset-drift threshold.",
        origin: "original notebook output",
        source: "model-monitoring.ipynb cell 116",
      },
      {
        path: "/projects/monitoring/feature-correlation.png",
        caption:
          "Pearson correlation heatmap over numeric feature codes (note: categorical codes require cautious interpretation).",
        origin: "original notebook output",
        source: "model-monitoring.ipynb cell 44",
      },
    ],
    repositoryUrl: null,
    demoStatus: "case-study-only",
    demoPath: null,
    sourceProvenance:
      "Audited from model-monitoring.ipynb saved code and cell outputs.",
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/**
 * Verified quantitative datasets extracted from repository CSVs & notebooks
 * for interactive Recharts visualizations.
 */
export const HOUSE_PRICES_MODEL_COMPARISON = [
  {
    model: "Champion v3 (Tuned HGB)",
    mae: 15301.49,
    rmse: 26254.11,
    r2: 0.9101,
    gate: "PASSED",
  },
  {
    model: "Baseline v1 (HGB Log)",
    mae: 15645.26,
    rmse: 28197.08,
    r2: 0.8963,
    gate: "PASSED",
  },
  {
    model: "HGB Original Target",
    mae: 16461.58,
    rmse: 28415.48,
    r2: 0.8947,
    gate: "PASSED",
  },
  {
    model: "Random Forest",
    mae: 17433.62,
    rmse: 28867.07,
    r2: 0.8914,
    gate: "FAILED",
  },
  {
    model: "Ridge (alpha=10)",
    mae: 19200.04,
    rmse: 30619.52,
    r2: 0.8778,
    gate: "FAILED",
  },
];

export const HOUSE_PRICES_DRIFT_COMPARISON = [
  { feature: "Neighborhood", normalPsi: 0.056, driftPsi: 0.939, status: "High" },
  { feature: "YearBuilt", normalPsi: 0.043, driftPsi: 0.705, status: "High" },
  { feature: "OverallQual", normalPsi: 0.02, driftPsi: 0.68, status: "High" },
  { feature: "GrLivArea", normalPsi: 0.022, driftPsi: 0.545, status: "High" },
  { feature: "GarageArea", normalPsi: 0.029, driftPsi: 0.304, status: "High" },
  { feature: "HouseStyle", normalPsi: 0.009, driftPsi: 0.192, status: "Moderate" },
  { feature: "TotalBsmtSF", normalPsi: 0.026, driftPsi: 0.026, status: "Low" },
];

export const IMDB_TRAINING_HISTORY = [
  { epoch: "Epoch 1", trainLoss: 0.4504, validationLoss: 0.3818 },
  { epoch: "Epoch 2", trainLoss: 0.3479, validationLoss: 0.3654 },
  { epoch: "Epoch 3", trainLoss: 0.3213, validationLoss: 0.3642 },
];
