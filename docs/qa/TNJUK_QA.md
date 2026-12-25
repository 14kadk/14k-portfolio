# TNJUK QA — 25 December 2026

- Production Next.js 16.5.3 build: PASS (all existing routes and new TNJUK route compiled); Node 24.24.0.
- ESLint: PASS after targeted CommonJS test harness exception (no app lint exceptions).
- Four unit test groups: PASS (corpus/vectors, sparse and hybrid ranks, quote validation, mocked provider fallback and unavailable cases).
- 17 HTTP smoke checks against production build without keys: PASS. Includes all main routes, demo links, real BM25 retrieval, supplied-vector hybrid calculation, missing keys, invalid payloads, cross-origin rejection, rate limiter.
- Browser QA: BLOCKED in this environment. The Chromium wrapper exists but its executable /usr/lib/chromium/chromium does not; screenshots and runtime visual assertions were not obtained. Reusable browser QA script included.
- Actual Gemini/Groq generation in web app: NOT RUN. No secret keys provided or requested in chat. Fallback unit test uses mocked provider responses. Historical notebook results are displayed separately.
- Browser ONNX model initialization and encode: NOT RUN (external model dependency and browser limitations). Server hybrid tested using a known normalized passage vector, not a live query embedding.
- House Prices prediction: not re-run in this environment; service and model artifact byte-for-byte unchanged vs supplied repository. Existing House page HTTP 200.

See TNJUK_DEPLOYMENT.md for acceptance tests before publishing.
