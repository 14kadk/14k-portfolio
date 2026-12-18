# 14K — System Architecture

## Overview

14K is split into a static-first Next.js web application (`website/`) and an optional, decoupled Python inference microservice (`inference-service/`) for the House Prices MLOps live demo. Static portfolio content, case studies, and charts never depend on backend uptime.

```text
Browser (Next.js App Router on Vercel Hobby)
  ├── Static / SSG Routes: /, /projects, /projects/[slug], /about, /contact
  ├── Interactive Lab: /lab
  │     ├── GET  /api/house-prices/health   ──► Inference Service /health
  │     └── POST /api/house-prices/predict  ──► Inference Service /predict
  └── Contact Form (/contact)
        ├── Configured: POST Formspree endpoint
        └── Unconfigured: Honest mailto:akbar2kurnia1@gmail.com fallback

Inference Service (FastAPI + scikit-learn + skops on Render Free Tier)
  ├── Loads packaged HousePricePredictor v3 (model.skops + HouseDataImputer)
  ├── GET  /health
  ├── GET  /model-info
  └── POST /predict  (79-feature Kaggle House Prices contract, USD output)
```

## Key Architectural Choices

1. **Decoupled Backend Proxy:** Next.js Route Handlers (`/api/house-prices/*`) proxy requests to `INFERENCE_API_URL`, avoiding browser CORS exposure of backend URLs, enforcing request size limits, and returning clean cold-start/offline status states if the inference service is sleeping or unavailable.
2. **Typed Data-Driven Registry:** All projects live in `website/src/data/projects.ts` with strict TypeScript interfaces for metrics, provenance, limitations, visual assets, and demo capability (`live-verified` vs `case-study-only` vs `offline-ready`). Adding a new project requires only a new registry entry and public assets.
3. **Minimal Inference Footprint:** Instead of bundling the full MLflow tracking server and SQLite stack into the public inference container, `inference-service/` loads the exact serialized `HousePricePredictor` v3 `model.skops` artifact (`3.89 MB`) via `skops.io.load` + `HouseDataImputer`, reducing image size and RAM footprint to fit Render's 512 MB free tier while preserving the exact `/health`, `/model-info`, and `/predict` contract. Publicly excluded: `/metrics`, MLflow registry mutation, and Docker infrastructure endpoints.
4. **Zero-Flash Theme Architecture:** An inline head script sets `.dark` on `<html>` before first paint using `localStorage("14k-theme")` or `prefers-color-scheme`, paired with CSS custom properties for all surfaces, borders, typography, and Recharts palettes.
