# 14K — Implementation & QA Progress

**Status:** Local implementation, production build, inference service integration, and browser QA completed. External push/deployment pending explicit owner approval.

## Completed Milestones

1. **Workspace & Evidence Verification**
   - Audited `docs/PROJECT_MASTER.md`, `docs/project-content/PROJECT-CONTENT.md`, `project-registry.json`, `materials/personal/cv/cv.pdf`, `materials/personal/logo/14k-logo-reference.png`, `materials/personal/portrait/portrait.png`, and `materials/projects/house-prices-mlops/`.
   - Verified House Prices champion model `HousePricePredictor v3` (`MAE 15,301.49`, `RMSE 26,254.11`, `R² 0.9101`) vs baseline `v1` (`MAE 15,645.26`, `RMSE 28,197.08`, `R² 0.8963`).
   - Enforced privacy/asset gates: withheld `cv.pdf` download (`wa.me/6289699864658` present in raw file) and excluded PPE dataset photos (`publicationReviewRequired: true`).

2. **Website Implementation (`website/`)**
   - Next.js 16.5.3 (App Router), TypeScript, Tailwind CSS v4, Motion for React, Recharts, self-hosted `@fontsource-variable/*` fonts.
   - Implemented exact geometric 14K SVG brand mark, ~3.9s signature animation with replay and `prefers-reduced-motion` support, zero-flash persistent light/dark theme toggle, monochrome-to-color portrait reveal, and responsive navigation.
   - Built all routes: `/`, `/projects`, `/projects/[slug]` (5 case studies), `/lab`, `/about`, `/contact`.

3. **House Prices Inference Service (`inference-service/`)**
   - Built minimal FastAPI service reusing `model.skops` (`3.89 MB`) and `HouseDataImputer` (`188.93 MB` measured RSS, well inside Render's 512 MB free tier).
   - Fixed pandas 3.1.2 `LossySetitemError` when structural categoricals contain `None`/`null`.
   - Exposed `/health`, `/model-info`, `/predict` with strict CORS, payload size guard, and per-IP rate limiting; excluded admin/metrics endpoints.

4. **Automated & Browser QA Results**
   - `npx tsc --noEmit`: passed (0 errors).
   - `npm run lint`: passed (0 errors, 0 warnings).
   - `npm run build`: passed (14/14 routes built cleanly).
   - `pytest -v` (`inference-service/`): 2 passed (health, model-info, all artifact sample rows, HTTP 422 contract rejection).
   - Headless Chrome QA across 10 routes and 3 viewports (`1440px`, `768px`, `375px`):
     - 0 console errors, 0 page errors, 0 failed network requests, 0 broken images, 0 horizontal overflow after fixing a 6px tablet footer overflow and a `/lab` numeric `step` validation blocker.
     - Live `/lab` predictions verified via Next.js proxy to FastAPI: `Executive 2-Story (NoRidge)` = `$317,481`; `Modern 2-Story (CollgCr)` = `$205,456`.
