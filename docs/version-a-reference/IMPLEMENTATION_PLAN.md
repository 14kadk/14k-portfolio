# 14K — Implementation Plan

**Owner:** Akbar Dwi Kurniawan  
**Target:** `website/` (Next.js App Router, TypeScript, Tailwind CSS) + `inference-service/` (minimal FastAPI runtime for the existing House Prices champion model)  
**Source of Truth:** `docs/PROJECT_MASTER.md`

## Phases

1. **Evidence & Asset Reconciliation**
   - Reconcile `docs/project-content/project-registry.json` with `materials/projects/house-prices-mlops/` reports and `materials/personal/cv/cv.pdf`.
   - Enforce privacy & rights gates:
     - Exclude raw `cv.pdf` from public assets because it contains a WhatsApp phone link (`wa.me/6289699864658`); render the public CV profile on `/about` without phone/WhatsApp and flag redacted PDF approval as an owner action.
     - Exclude PPE dataset sample photos (`baseline-prediction-01.png`, `baseline-prediction-02.png`) marked `publicationReviewRequired: true`; publish only the four YOLOv8/dataset evaluation plots.
     - Copy only approved, non-sensitive visual assets into `website/public/`.

2. **Design System & Brand Motion**
   - Implement the approved 14K palette (`#F5F4F0`, `#141414`, `#800020`, `#B85C70`, `#B39A68`) with WCAG AA contrast across light and dark modes, zero-flash theme script, and persistent `localStorage` toggle.
   - Trace the exact supplied 14K logo geometry into SVG and implement the ~4-second Motion for React signature reveal (`Akbar Dwi Kurniawan` → highlight `A`, `D`, `K` → morph `A→1`, `D→4`, keep `K` → assemble left monogram → rotate 90° clockwise → settle monochrome mark) with replay and `prefers-reduced-motion` support.
   - Implement the monochrome-to-color portrait reveal on hover/focus/tap.

3. **Pages & Data-Driven Case Studies**
   - Typed project registry (`website/src/data/projects.ts`) supporting categories, verified metrics with provenance, visual evidence, limitations, and modular demo adapters.
   - Routes: `/`, `/projects`, `/projects/[slug]`, `/lab`, `/about`, `/contact`.
   - Interactive Recharts data visualizations derived directly from verified `house-prices-mlops` CSV/JSON reports (`mlflow_model_comparison.csv`, `hgb_tuning_comparison.csv`, `drift_report.csv`) and `imdb-sentiment` loss history.

4. **House Prices Inference Service & `/lab` Integration**
   - Minimal FastAPI service (`inference-service/`) reusing `model.skops` (HousePricePredictor v3) and `HouseDataImputer` from `materials/projects/house-prices-mlops/` with `/health`, `/model-info`, `/predict`, strict CORS, Pydantic input validation, and no exposed admin/metrics routes.
   - Next.js API proxy (`/api/house-prices/predict`, `/api/house-prices/health`) + interactive `/lab` predictor with presets, validated form controls, USD output, model version display, cold-start/error handling, and educational estimate disclaimer.
   - Contact form integration with Formspree env config (`NEXT_PUBLIC_FORMSPREE_ENDPOINT`), client/server validation, honeypot spam field, and honest `mailto:akbar2kurnia1@gmail.com` fallback when unconfigured.

5. **QA & Deployment Readiness**
   - Run `tsc --noEmit`, ESLint, Next.js production `build`, Python inference smoke tests, and live browser QA across desktop, tablet, and mobile in light and dark themes.
   - Prepare Vercel (`website/`) and Render (`inference-service/`) deployment configurations and `.env.example`.
