# 14K — Technical Decisions

1. **Exact SVG Tracing for 14K Brand Mark**
   - Traced directly from `materials/personal/logo/14k-logo-reference.png` (`1255×597` PNG, left monogram `590×591`, right rotated mark `591×590`).
   - Encoded as 6 rounded-cap strokes in a `100×100` SVG viewBox rotated `90deg` clockwise around `(50, 50)`, avoiding any substitute or approximate geometry.

2. **Self-Hosted Variable Fonts (`@fontsource-variable/*`)**
   - Replaced runtime Google Fonts fetching (`next/font/google`) with `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono`.
   - Eliminates external font build failures in offline/restricted environments and prevents layout shift.

3. **Zero-Flash Theme Persistence via `useSyncExternalStore`**
   - An inline `<head>` script resolves `localStorage("14k-theme")` or `prefers-color-scheme` before React hydration.
   - `ThemeProvider` uses React 19 `useSyncExternalStore` rather than synchronous `setState` inside `useEffect`, satisfying strict `eslint-plugin-react-hooks` rules.

4. **Minimal Public Inference Service (`inference-service/`) vs Full Docker MLOps Stack**
   - `materials/projects/house-prices-mlops/` uses MLflow + SQLite + Prometheus + Grafana + cAdvisor across four containers.
   - To fit Render's 512 MB free tier without retraining or exposing admin/metrics routes, `inference-service/` loads the exact `HousePricePredictor v3` `model.skops` (`3.89 MB`) and `HouseDataImputer` directly via `skops.io.load` (`188.93 MB` measured RSS).
   - Fixed a pandas 3.1.2 `LossySetitemError` on single-row payloads containing `None` in categorical columns (`MasVnrType`) by explicitly casting non-numeric schema columns to `object` dtype prior to calling `model.predict()`.

5. **Privacy & Asset Redistribution Gates**
   - `materials/personal/cv/cv.pdf` contains a WhatsApp phone link (`wa.me/6289699864658`); withheld from `website/public/` until a phone-redacted PDF is approved by the owner.
   - `baseline-prediction-01.png` and `baseline-prediction-02.png` (PPE dataset photos) were excluded per `publicationReviewRequired: true`; only the four evaluation/distribution plots are published.
