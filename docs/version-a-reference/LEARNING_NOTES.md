# 14K — Learning Notes (Post-Launch Walkthrough Reference)

These notes support the post-launch end-to-end engineering walkthrough across every layer of 14K.

## 1. Frontend & Design System (`website/`)
- **Next.js App Router + Static-First Architecture:** Marketing and case-study pages (`/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`) pre-render statically so portfolio availability never depends on backend uptime.
- **Zero-Flash Theme Switching:** Inline `<head>` script sets `.dark` on `<html>` before hydration; `ThemeProvider` reads and updates DOM state cleanly via `useSyncExternalStore`.
- **Signature 14K Brand Animation:** `SignatureAnimation` sequences the exact 6-step narrative (`Akbar Dwi Kurniawan` → highlight `A/D/K` → `1/4/K` → left monogram SVG → 90° clockwise rotation → monochrome mark) using Motion for React and `prefers-reduced-motion` awareness.
- **Portrait Reveal:** Original `portrait.png` uses CSS `grayscale(100%)` transitioning to natural color on hover, keyboard focus, or touch tap.

## 2. Data-Driven Registry & Verification Discipline
- `website/src/data/projects.ts` acts as a typed single source of truth for case studies, verified metrics with provenance strings, limitations, and visual evidence paths.
- Adding future projects or live demos requires adding a new entry in `projects.ts` (and optional API proxy route) without modifying page templates or navigation.

## 3. House Prices Inference Service (`inference-service/`)
- **Reusing the Trained Champion Artifact:** Loads `model.skops` (`HousePricePredictor` v3, `3.89 MB`) alongside `HouseDataImputer` (`src/preprocessing.py`) directly via `skops.io.load`.
- **Contract Preservation:** Enforces the exact 79-feature input schema (`input_example.json`), casts numeric features to `float64` and categorical features to `object` (preventing pandas 3.x `LossySetitemError` when structural categoricals are `null`), and returns `{ predicted_sale_price, currency: "USD", model_name, model_version }`.
- **Security Boundaries:** Restricts CORS (`ALLOWED_ORIGINS`), caps JSON body size (`32 KB`), applies per-IP sliding-window rate limiting on `/predict`, and omits `/metrics` and MLflow registry mutation endpoints from the public deployment.
