# Version B architecture

## User experience and routes

`/` is the primary recruitment narrative. Its anchor links move through profile, work and contact; `/projects` offers category filtering, `/projects/[slug]` shows case studies, `/about` and `/contact` are deeper pages. `/playground` is the overview for interactive-ready projects, populated from the project registry. `/playground/house-prices` hosts the existing trained-model regression demo; `/playground/tnjuk` hosts the Jakarta transit RAG assistant; each has its own Under the Hood view. The old `/lab` route redirects to House Prices.

The visual system uses warm ivory, charcoal, restrained maroon and golden accents; styles share CSS theme variables and the selected theme is stored locally. The intro auto-plays once per browser session, can be replayed or skipped, and respects reduced motion. The signature is a staged glyph transition followed by rotation of the traced original logo, not an exact mathematical interpolation of font outlines.

## Serving architecture

```mermaid
flowchart LR
    U[Visitor] --> W[Next.js portfolio]
    W --> F[Property scenario editor]
    F --> V[Three.js illustrative scene]
    F --> P[Next.js server API proxy]
    P --> A[FastAPI inference]
    A --> S[79-feature schema]
    S --> M[Trained champion v3 pipeline]
    M --> A
    A --> P
    P --> W
```

The public website does not need access to the model file. Server-side configuration points its API proxy to FastAPI. The backend loads the exported skops pipeline using an explicit trust list, prepares the feature DataFrame, and returns model metadata with the numeric USD prediction. Client controls preserve the complete example scenario, update dependent floor and garage fields, and remove stale displayed results on changes. Range checks are provided in the UI; schema validation is enforced in the API. Changing a property can still create out-of-distribution feature combinations, so predictions are educational only.

The model is a HistGradientBoostingRegressor with domain-aware imputation and transformed regression target. The reported MAE, RMSE and R² are original local validation scores; they are not online production metrics. Original MLflow, Grafana, quality gates and drift investigation are documented as past engineering work, not claimed to be running in the compact portfolio service.

## Maintenance and scope

- The portfolio registry is declarative; future projects need a detail entry, evidence, optional actual prediction route and validation.
- Heavy browser-dependent Three.js runs only in the Playground and loads client-side. A CSS illustration fallback is available when a WebGL renderer cannot initialize. The preview is illustrative and does not simulate market price or construction.
- Theme preference is client-local. CV and social links are owner-approved. Contact form needs an optional configured Formspree endpoint; direct mail link remains available.
- No public deployment was performed. Free-tier hosting plan limits and provider cold starts require checking at deployment time.
