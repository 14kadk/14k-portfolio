# 14K — Project Master Specification

**Owner:** Akbar Dwi Kurniawan  
**Brand:** 14K  
**Tagline:** Data. Intelligence. Engineering.  
**Status:** Approved direction; implementation and deployment pending.

## 01. Vision and priorities
Build a polished, responsive personal Data Science, Machine Learning and AI Engineering portfolio. Present an engineering portfolio, not an assignment showcase. Prioritize a working public website before detailed end-to-end learning. Use free-tier services where feasible. Do not imply commercial clients, employment, production adoption or unverified impact. Public content is in English.

## 02. Brand identity
14K derives from Akbar Dwi Kurniawan: A becomes 1, D becomes 4, K remains K. Preserve the supplied original logo geometry.

**Personal statement (verbatim):**

> I believe meaningful solutions begin with understanding the problem — then turning data, experimentation, and engineering into something that works as well as it looks.

## 03. Design system
Balanced Professional; Modern Editorial Minimalism. Elegant, intelligent, confident and understated. Spacious layouts, strong hierarchy, modern sans-serif editorial typography, subtle purposeful motion. Avoid generic template aesthetics, excessive gradients, glass effects and decorative clutter.

| Token | Value | Role |
|---|---|---|
| Warm Ivory | #F5F4F0 | Light background |
| Deep Charcoal | #141414 | Dark background / light foreground |
| Signature Maroon | #800020 | Primary brand accent / primary CTA |
| Muted Burgundy | #B85C70 | Dark-mode accent |
| Muted Gold | #B39A68 | Secondary accent / fine details |

Approximate visual emphasis: 65% background, 25% structure, 7% maroon, 3% gold; not literal CSS quotas. Neutral grays are allowed for functional text and borders. Use darker gold variants on light backgrounds when required for contrast. Keep the final logo monochrome. Choose typography and spacing during implementation and document the choices. Respect WCAG AA contrast, keyboard focus and reduced motion. Theme defaults to system preference; provide a persistent manual toggle and avoid theme flash. All charts, forms and surfaces must adapt.

## 04. Information architecture
- `/`: Hero, About preview, Expertise, Selected Projects, Technical Highlights, Contact.
- `/projects`: extensible project collection with clear categories.
- `/projects/[slug]`: individual project case studies.
- `/lab`: experiments and available interactive demos; clearly distinguish unavailable demos.
- `/about`: professional profile, education, experience and CV.
- `/contact`: contact links and form.

Provide consistent navigation, footer, mobile navigation, meaningful page titles, metadata, social previews and accessible landmarks. No dead links or empty placeholder sections in the release.

## 05. Hero and interaction
Show the owner's name, professional headline, tagline, locked personal statement, portrait and project/contact calls to action. Portrait uses the original color photo with CSS grayscale by default and a smooth full-color reveal on hover. Provide equivalent focus/touch behavior and reduced-motion support. Preserve natural appearance and avoid artificial retouching. Optimize images without distorting them.

## 06. Signature brand animation
Inspect `materials/personal/logo/` for the original reference containing both orientations. Sequence:
1. Display Akbar Dwi Kurniawan.
2. Highlight A, D, K with the signature accent.
3. Transform A into 1 and D into 4; K remains.
4. Merge 14K into the exact left-hand monogram in the supplied reference.
5. Rotate that monogram 90 degrees clockwise to form the exact right-hand final logo.
6. Settle into the final monochrome brand mark.

Target approximately four seconds, adjustable for visual quality. Prefer SVG and Motion for React; do not invent substitute geometry. Play automatically once on initial visit, provide replay, do not block navigation or interaction. Reduced-motion users receive a static final mark. Validate both themes and mobile layout. If tracing cannot faithfully reproduce the source, flag the issue rather than silently redesigning the mark.

## 07. Professional profile
**Headline:** Data Science · Machine Learning · AI Engineering

**About Me:**

My background in geophysical engineering shaped the way I approach complex problems: through curiosity, analytical thinking, and evidence.

With experience spanning scientific research and financial services, I bring together technical understanding and business perspective in my work with data and artificial intelligence.

My current focus lies at the intersection of data science, machine learning, and AI engineering — exploring not only how models learn, but also how they can be optimized, deployed, monitored, and transformed into reliable solutions.

Through 14K, I document this journey of turning ideas, experiments, and engineering into meaningful applications.

Timeline (verify against CV):
- ITS, Bachelor of Geophysical Engineering, Aug 2019–Sep 2023; GPA 3.68/4, Cum Laude.
- Research Intern, PSDMBP, Ministry of Energy and Mineral Resources, Nov 2022–May 2023.
- My Digital Academy, Bank Mandiri, Jun–Jul 2025; national camp business stream, top 50 of over 550.
- Emerging Leaders Development Intern, Bank Mandiri, Sep–Nov 2025; market analysis, business performance and operational improvement.
- Dibimbing.id Data Science & Machine Learning bootcamp, Jun 2026–present; ongoing, not completed.

Expertise groups: Data Science & Analytics (Python, SQL, Pandas, NumPy, statistics, EDA, visualization, feature engineering); Machine Learning (scikit-learn, SHAP, LIME, regression, classification, forecasting, evaluation); Deep Learning & Computer Vision (CNN, YOLOv8); NLP & Model Optimization (DistilBERT, LoRA, ONNX); Generative AI (LangGraph, embeddings, LLM APIs, RAG, prompt engineering, agents); MLOps (MLflow, FastAPI, Docker, Grafana, Prometheus). Do not use invented skill percentages.

## 08. Selected projects
Exactly five initial projects, with House Prices as the featured project. Use `docs/project-content/PROJECT-CONTENT.md`, `project-registry.json`, notebook outputs and original repository evidence. Inspect actual files before publication. Each case study includes context, problem, approach, 4–5 technical contributions, stack, verified results, limitations, visual evidence and available links. Omit assignment numbering from public presentation, retain attribution. Do not fabricate repositories or demos.

| Project | Scope and evidence to verify |
|---|---|
| House Prices MLOps Platform | Kaggle house prices, regression, validation, MLflow quality gates and registry, promotion/rollback, FastAPI, Docker Compose, Prometheus/Grafana/cAdvisor, drift analysis; historical smoke tests 5/5. |
| TNJUK — RAG-Based Public Transportation Assistant | Five transport modes, BM25 and semantic retrieval, weighted reciprocal rank fusion, Gemini/Groq, incremental knowledge base and retrieval/groundedness/abstention evaluation. |
| Efficient Sentiment Classification for Edge AI | IMDB, DistilBERT, LoRA, ONNX INT8; reported 74.85% model size reduction, 1.09% trainable parameters and 84.2% INT8 test accuracy. |
| PPE Detection — Custom Object Detection with YOLOv8 | 1,416 images, 11 classes, four configurations, ONNX export; reported test precision 79.53%, mAP50 55.02%. |
| Model Monitoring & Drift Detection | Bike Sharing, chronological validation, Evidently, seasonal references, consolidated dashboard, statistical interaction test with HAC robust SE; reported baseline MAE 32.31 and 12/12 monthly performance alerts in historical 2012 simulation. |

Numbers above are historical content-pack findings, not independently reverified in this specification. Confirm metric definitions, split, units and provenance against artifacts. House Prices historical candidate MAE 15,645.26, RMSE 28,197.08, R² 0.8963; verify before publishing. Do not confuse simulated alerts with real production incidents. Prefer real outputs and diagrams; label illustrative visuals. Verify PPE image rights before publishing; otherwise use permitted evaluation plots.

## 09. House Prices interactive demo
Reuse `materials/projects/house-prices-mlops/` rather than retraining or rebuilding unnecessarily. Repository: https://github.com/14kadk/assignment-47-house-prices-mlops. Existing local Docker implementation is not a public deployment.

Inspect model artifacts, dependencies, API contract, required feature schema and preprocessing. Existing endpoints include `/health`, `/model-info`, `/predict`, `/metrics`; verify actual behavior. Provide a friendly prediction form with validated inputs, documented defaults where appropriate, sample presets, USD result, model version when available, loading/error/cold-start states and reset. Never invent missing features or silently change the model contract. Explain that predictions are educational estimates, not appraisals.

Deploy a minimal inference service using the actual trained model if feasible. Do not expose administrative promotion/rollback or monitoring endpoints publicly. Present full lifecycle architecture, registry, quality gates, rollback, monitoring and drift through verified screenshots and explanations; distinguish these from the live inference service. Verify memory, artifact size, startup, licensing and external prediction before enabling a Live Demo CTA. If free hosting fails, release the portfolio with an honest documented demo status and evidence; never simulate a live prediction without labeling it.

## 10. Technical architecture
Preferred frontend: Next.js, TypeScript, Tailwind CSS, shadcn/ui where useful, Motion for React, Recharts for meaningful data visualizations. Use stable compatible versions and a lockfile. Backend: existing Python/FastAPI/scikit-learn inference service. Keep static content independent of backend uptime. Use server-side integration or narrowly scoped CORS as appropriate. No paid LLM API, database or authentication required for launch.

## 11. Extensibility
Use a typed data-driven project registry with stable slug, title, category, summary, contributions, stack, metrics with provenance, assets, links and optional demo configuration/status. Reusable project cards and detail templates must allow future projects without changing navigation or core layout. Keep demo adapters modular. Four notebook projects are documented case studies initially, not promised live demos.

## 12. Deployment and contact
Accounts prepared: GitHub, Google/Antigravity, Vercel, Render, Formspree. Target Rp0 initial launch; verify current free-tier limits and terms before deployment. Vercel Hobby for personal frontend; Render candidate for inference; Formspree candidate for contact. Use free subdomains and HTTPS. Do not purchase services or domains.

Contact: akbar2kurnia1@gmail.com; https://github.com/14kadk; https://www.linkedin.com/in/akbar2kurnia1/; Surabaya, Indonesia. Downloadable CV after privacy review. Do not publish personal phone/WhatsApp. Inspect CV for sensitive details and obtain approval for the public version. Contact form requires real configured endpoint, validation, spam protection, accessible status and tested delivery. Until configured, offer email link rather than fake success.

## 13. Workspace and workflow
Expected local layout:
```
14K/
  materials/
    projects/
      house-prices-mlops/
      tnjuk-rag/
      imdb-sentiment/
      ppe-detection/
      model-monitoring/
    personal/
      logo/
      portrait/
      cv/cv.pdf
  docs/
    PROJECT_MASTER.md
    project-content/
  website/
```
Inspect actual filenames and contents; do not assume exact image extensions. Work in `website/`; preserve raw materials and original repository. Copy only approved optimized public assets into website. Do not publish raw notebooks, datasets, secrets or unrelated personal files by default. Avoid nested Git repositories.

Agent workflow: inspect assets and source; reconcile evidence; plan; implement integrated website; run automated checks; inspect rendered pages in browser; fix and retest; document deployment steps. Continue independently on reversible local implementation decisions. Ask owner approval before push, deployment, paid services, public disclosure or external data transfer. Record blockers and assumptions. Do not spend the deadline on unnecessary refactoring or tutorials.

Maintain ARCHITECTURE.md, DESIGN_SYSTEM.md, IMPLEMENTATION_PLAN.md, PROGRESS.md, TECHNICAL_DECISIONS.md and LEARNING_NOTES.md as useful concise records. Explain setup and implementation end-to-end after launch.

## 14. Security and privacy
Use environment variables and `.env.example` with placeholders; never commit credentials. Validate input, constrain request sizes, handle errors safely, restrict CORS, avoid logging personal data, and use rate limiting or abuse protection where feasible. Review dependencies and public assets. Do not expose model administration or private monitoring infrastructure. Never claim security guarantees without testing.

## 15. Quality assurance and acceptance
- Production build, lint, type checks and relevant tests pass.
- All routes, links, navigation and project details work; five projects are present and factual.
- Browser QA at mobile, tablet and desktop widths in both themes; no overflow, unreadable contrast or broken assets.
- Keyboard navigation, focus, reduced motion, theme persistence and portrait interactions verified.
- Signature animation faithfully matches supplied logo, plays once, replays and does not block content.
- Optimize images, fonts and scripts; check performance and report measured results rather than inventing scores.
- Contact form delivery tested before enabling; email fallback works.
- Public demo independently tested before live label; backend failure does not break portfolio.
- Review public CV, contact data, asset rights and secrets before deployment.
- Document reproducible local setup, deployment configuration, limitations and remaining work.

## 16. Release priorities and open decisions
P0: polished functional portfolio, five case studies, brand identity, responsive design, contact links, accessibility and deployable frontend. P1: actual House Prices live inference and working contact form, pursued without blocking frontend release. P2: additional projects/demos and detailed learning walkthrough.

Open implementation decisions: exact typography, component details, logo tracing fidelity, public CV privacy review, actual model resource requirements, free-tier suitability, form endpoint and deployment URLs. These are not verified by this document. Owner approval is required for external release. Use this specification as the source of truth; record any proposed deviations explicitly.
