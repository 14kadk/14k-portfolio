# 14K — Project content pack
Prepared 18 December 2026. Four notebooks audited from saved code and outputs; no execution. House Prices content is provisional until its repository and deployment are inspected.

## How to use
Extract this package into your local 14K/docs or materials folder. The registry is content input for the coding agent, not a deployed application. Copy only approved assets into website/public/projects. Keep raw notebooks and private materials outside the public repo. All five demoStatus fields remain coming-soon until testing confirms public deployment. The four notebook projects do not need deployment for launch.

## Project descriptions (English)

### House Prices Prediction & MLOps Pipeline
*Assignment 47 · End-to-end ML engineering*

An end-to-end regression system for estimating residential sale prices, built around a reproducible model lifecycle from experimentation to monitored inference.

- Prepared a house-price regression pipeline with numerical and categorical preprocessing and compared candidate models.
- Tracked experiments and registered model versions in MLflow, with quality gates, promotion and rollback workflows.
- Served predictions through FastAPI and containerized the application with Docker Compose.
- Integrated Prometheus and Grafana for service monitoring and evaluated data drift using simulated scenarios.

**Stack:** Python · scikit-learn · MLflow · FastAPI · Docker Compose · Prometheus · Grafana

**Limitations:** Public deployment is not yet verified. Repository contents, API schema, screenshots and metrics require final inspection before publication.

**Evidence:** Prior conversation and reported GitHub repository; not reread in this audit

### TNJUK — RAG-Based Public Transportation Assistant
*Assignment 28 · Generative AI notebook prototype*

An Indonesian-language, knowledge-grounded chatbot prototype for navigating public transportation information in Jakarta, combining semantic retrieval, keyword matching and LLM-based answer generation.

- Built a seven-document knowledge base covering five transport modes, fares, tickets and passenger guidance; indexed 79 text chunks.
- Combined MiniLM embeddings with ChromaDB and BM25 using equally weighted reciprocal rank fusion; passed the top three retrieved chunks to the generator.
- Configured Gemini and Groq providers and tested successful generation with Groq when the primary provider was unavailable.
- Extended the knowledge base incrementally from 79 to 81 chunks and rebuilt the sparse retriever.
- Evaluated retrieval and generation across eight scenarios, including missing information and out-of-domain questions.

**Stack:** Python · LangChain · ChromaDB · Sentence Transformers · BM25 · Gemini · Groq · Google Colab

**Limitations:** Some answers contain unsupported details or irrelevant operator context. No validated route planner, real-time data, conversation memory or public deployment. No quantitative accuracy claim.

**Evidence:** tnjuk-rag.ipynb (Assignment 28; code and stored outputs)

**Visual assets:**
- assets/tnjuk/rag-architecture.png — Architecture reconstructed from notebook implementation. (tnjuk-rag.ipynb cells 40–79, 96–109; reconstructed diagram)

### Efficient Sentiment Classification for Edge AI
*Assignment 24 · NLP and model optimization*

A resource-conscious sentiment classifier that fine-tunes DistilBERT with LoRA and benchmarks ONNX export and INT8 quantization to explore the trade-off between classification quality and inference efficiency.

- Removed duplicate and cross-split reviews, then sampled stratified training, validation and test sets of 5,000, 1,000 and 1,000 reviews.
- Fine-tuned DistilBERT with LoRA, optimizing only 1.09% of model parameters in the selected configuration.
- Compared LoRA rank and learning-rate settings, improving validation macro F1 from 0.831 to 0.848.
- Merged the selected adapter, exported ONNX FP32 and applied dynamic INT8 quantization; reduced ONNX model size from 255.55 to 64.27 MiB (74.85%).
- Measured 84.2% INT8 test accuracy versus 85.8% FP32 on 1,000 reviews; observed mean CPU inference latency of 92.636 ms for INT8 versus 168.803 ms for PyTorch FP32 in a 200-sample benchmark repeated three times.

**Stack:** Python · PyTorch · Hugging Face Transformers · PEFT · LoRA · ONNX Runtime · scikit-learn · Google Colab

**Limitations:** CPU benchmark in Colab, not on a physical edge device; PyTorch used one thread and ONNX thread settings were not explicitly matched. The 128-token limit truncates most reviews. No public deployment.

**Evidence:** imdb-sentiment.ipynb (Assignment 24; code and stored outputs)

**Visual assets:**
- assets/imdb/baseline-validation-confusion-matrix.png — Confusion matrix of the baseline on 1,000 validation reviews; not the tuned or INT8 model. (imdb-sentiment.ipynb cell 88; reconstructed from numeric output)
- assets/imdb/baseline-training-validation-loss.png — Baseline training and validation loss across three epochs. (imdb-sentiment.ipynb cell 95; original notebook output)
- assets/imdb/review-length-distribution.png — Training review word-count distribution. (imdb-sentiment.ipynb cell 20; original notebook output)
- assets/imdb/class-distribution.png — Original training split class distribution. (imdb-sentiment.ipynb cell 15; original notebook output)

### AI-Based Construction Safety Monitoring with YOLOv8
*Assignment 23 · Computer vision experiment*

A custom object detection experiment for identifying workers, protective equipment and PPE violations in construction imagery, with attention to annotation quality and deployment-format trade-offs.

- Audited the Construction-PPE dataset of 1,416 images across 11 classes, validated bounding boxes and removed 10 verified duplicate orphan label files.
- Trained a YOLOv8n baseline and compared three tuning configurations varying model size, input resolution and learning rate.
- Selected YOLOv8s after validation mAP50 increased from 0.5719 to 0.5930.
- Evaluated on 141 held-out test images, achieving precision 79.53%, recall 50.87%, mAP50 55.02% and mAP50–95 27.56%.
- Exported the best model to ONNX and compared CPU inference and prediction consistency against PyTorch; the single-image CPU benchmark showed only a small latency difference.

**Stack:** Python · Ultralytics YOLOv8 · PyTorch · OpenCV · ONNX Runtime · Google Colab

**Limitations:** Violation classes are harder to detect; no_boots test recall was zero. Not suitable as a standalone safety enforcement tool. The CPU latency comparison used one image repeated 30 times. Verify dataset-image redistribution permissions before public use. No public deployment.

**Evidence:** ppe-detection.ipynb (Assignment 23; code and stored outputs)

**Visual assets:**
- assets/ppe/yolov8s-validation-pr-curve.png — Precision-recall curves for the selected YOLOv8s validation run. (ppe-detection.ipynb cell 73, output 15; original notebook output)
- baseline-prediction-01.png (source only; not redistributed) — Original baseline model prediction example; not the selected YOLOv8s model. (ppe-detection.ipynb cell 62, output 1; original notebook output)
- baseline-prediction-02.png (source only; not redistributed) — Original baseline model prediction example; not the selected YOLOv8s model. (ppe-detection.ipynb cell 62, output 4; original notebook output)
- assets/ppe/yolov8s-validation-confusion-matrix.png — Selected YOLOv8s validation object-detection confusion matrix. (ppe-detection.ipynb cell 73, output 11; original notebook output)
- assets/ppe/yolov8s-training-results.png — Training history of the selected YOLOv8s experiment. (ppe-detection.ipynb cell 73, output 1; original notebook output)
- assets/ppe/class-distribution.png — Construction-PPE class distribution from notebook. (ppe-detection.ipynb cell 19; original notebook output)

### Bike Sharing — Model Monitoring & Drift Detection
*Assignment 34 · MLOps monitoring experiment*

A chronological monitoring simulation that investigates data drift, performance degradation and potential concept drift in a bike-sharing demand regression model.

- Compared linear regression, random forest and histogram gradient boosting with January–October 2011 training and November–December 2011 validation.
- Selected HistGradientBoostingRegressor with validation MAE 32.31 and RMSE 49.65.
- Generated monthly Evidently data-drift reports for 2012 and compared annual and season-matched reference periods.
- Built a consolidated monitoring dashboard combining feature drift, MAE, RMSE and threshold alerts; detected dataset drift in 9 of 12 months and performance alerts in all 12.
- Investigated feature–target relationship changes with year-interaction regression and HAC-robust joint testing, finding evidence consistent with potential concept drift.

**Stack:** Python · Pandas · scikit-learn · Evidently AI · Statsmodels · Matplotlib · Google Colab

**Limitations:** Historical 2012 data simulated production; not a live monitored system. Annual-reference drift may reflect seasonality. Concept drift is supported by interaction evidence, not proven causally. No public deployment.

**Evidence:** model-monitoring.ipynb (Assignment 34; code and stored outputs)

**Visual assets:**
- assets/monitoring/consolidated-monitoring-dashboard.png — Consolidated monitoring dashboard from historical 2012 evaluation. (model-monitoring.ipynb cell 122; original notebook output)
- assets/monitoring/feature-correlation.png — Pearson correlation heatmap from numeric feature codes; categorical correlations should not be overinterpreted. (model-monitoring.ipynb cell 44; original notebook output)
- assets/monitoring/monthly-performance.png — Monthly MAE and RMSE with validation baseline. (model-monitoring.ipynb cell 114; original notebook output)
- assets/monitoring/monthly-data-drift.png — Monthly drift share with threshold. (model-monitoring.ipynb cell 116; original notebook output)

## Assignment rubric and remaining checks
- Feature distribution: IMDB review-length distribution (original output).
- Correlation: Bike Sharing correlation heatmap (original output).
- Confusion matrix: IMDB baseline validation matrix (reconstructed from cell 88); object detection matrix also available.
- Training/validation curve: IMDB baseline loss by epoch is available, but is not a classical score-versus-training-set-size learning curve. Verify instructor requirement before claiming the learning-curve item is fully met.
- Prediction pipeline: House Prices only; public demo is pending. Read actual API schema, artifacts, README and screenshots during implementation. Never fake prediction or deployment.
- PPE dataset photos: only publish after checking the dataset license/permissions; use PR curve or other original chart otherwise.
- Cell and output indices above are zero-based. Figures reconstructed from numbers or code are marked accordingly.
- No raw notebooks, model weights, personal paths, credentials or external stock photography included.
