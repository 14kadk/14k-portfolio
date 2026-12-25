# TNJUK V2 — deployment and testing

## Update the existing 14K repository (not a new deployment)
This revision is based on the supplied `14k-portfolio-main.zip`. The original House Prices FastAPI service, trained artifact, profile, CV, imagery and theme system are unchanged. The ZIP contains only added or modified files; extract it and merge its `website` and `docs` folders into the existing Git repository (the folder containing `.git`, `website`, and `inference-service`). Preserve your local `.env.local` and any newer edits. Do not replace the entire website directory. Use `git status --short` to review.

## Local test
From the existing repository root in PowerShell:

```powershell
cd website
npm ci
npm run lint
node --test tests/tnjuk.test.cjs
npm run dev
```

Open the server URL printed in the terminal and append `/playground/tnjuk`, or choose TNJUK from the `/playground` overview. Do not alter the House Prices environment variables. TNJUK will retrieve evidence even if no model-provider key has been set. Add the following to the existing ignored `website/.env.local` and restart the development server when ready to test generation:

```dotenv
GEMINI_API_KEY=your-own-key
GROQ_API_KEY=your-own-key
```

At least one valid key is required for answers. Both are recommended for fallback, subject to provider quotas and availability. Never commit them, paste them into chat, prefix them with NEXT_PUBLIC_, or include them in screenshots. Optional overrides: TNJUK_GEMINI_MODEL and TNJUK_GROQ_MODEL. Defaults are the model IDs present in the generation review: `gemini-3.5-flash-lite` and `openai/gpt-oss-20b`. If a model becomes unavailable, set a currently supported JSON-capable model and re-test.

## Vercel
1. Keep the existing `14k-portfolio` Next.js project with root directory `website`. TNJUK is a new Next.js API route; it needs neither Docker nor a third Vercel project. Existing House Prices inference remains separate and its environment variables must be retained.
2. Vercel project Settings > Environment Variables > add `GEMINI_API_KEY` and `GROQ_API_KEY` as server-side secrets for Production. Keep optional model-name overrides as config values. Obtain or rotate keys in the official provider consoles. Confirm current free quotas and disable paid spending if applicable. Do not activate billing unnecessarily.
3. After local verification, run from the repository root:

```powershell
git status --short
git add website docs README.md
git diff --cached --stat
git commit -m "feat: add TNJUK hybrid RAG playground"
git push origin main
```

If the repo already has uncommitted unrelated work, stage only the revision files instead.
4. Let the existing Vercel project auto-deploy. If environment variables were added after a deployment, redeploy the latest commit. Open `https://14k-portfolio.vercel.app/playground/tnjuk` and follow the acceptance checklist below.

## Architecture
```mermaid
flowchart LR
    U[Visitor] --> UI[Next.js TNJUK chat]
    UI -->|Optional query encoding| E[Browser quantized multilingual E5]
    E -->|384-dimensional vector| UI
    UI -->|Same-origin POST| A[Next.js API]
    A --> B[Contextual BM25]
    A --> D[Dense cosine ranking]
    B --> F[Top 3 BM25 or weighted RRF]
    D --> F
    F --> G[Gemini JSON generation]
    G -->|HTTP error or invalid output| H[Groq fallback]
    G --> V[Server quote ID validation]
    H --> V
    V --> UI
```

Release corpus: 83 chunks, 384-dimensional normalized passage vectors. Fast retrieval is BM25 (default). Hybrid is opt-in; the browser downloads a quantized E5 ONNX model and runs a Web Worker. It must pass three original-passage cosine checks (minimum 0.97) before use; failure falls back to BM25. The CDN/runtime and model revision are pinned in the worker. This browser runtime is not the evaluated notebook runtime. The server does real dense + sparse candidate scoring and weighted RRF, not fabricated rankings. Before public release, verify that the external model loads successfully on a real device and network. The input embedding is client-provided, so the endpoint checks dimension/norm but cannot certify that an arbitrary client computed it from the stated question.

Generation chooses quote IDs, not free-form quotations. The API maps IDs to exact excerpts in returned evidence and rejects malformed claims, unknown quotes, and key leakage. This establishes reference integrity, not factual entailment. The notebook's generation review predates this web implementation; its results should not be presented as QA of the deployed API. The server sends only the question, optional previous question and retrieved quote options to the configured LLM providers. No external search or live transit tracking. The chat does not intentionally persist conversation history server-side. Do not enter sensitive data; provider processing policies apply.

Per-instance, best-effort IP limiter: 5 requests/minute/IP, 30 requests/minute/function instance. This is not a durable distributed quota or authentication. Public endpoints can still exhaust provider quotas; set provider-side caps, consider Vercel firewall controls and a durable limiter if traffic grows. Only signed-in provider console owners manage billing/key access.

## Actual evaluation evidence
Frozen retrieval benchmark (original 81 chunks; 12 answerable held-out questions; k=3):
| Variant | All evidence | MRR | Precision |
| --- | ---: | ---: | ---: |
| V1 Hybrid | 8/12 (66.7%) | 0.5833 | 0.2222 |
| BM25 contextual | 10/12 (83.3%) | 0.6528 | 0.2778 |
| Hybrid E5 contextual | 12/12 (100%) | 0.9167 | 0.3333 |

Primary improvement +33.33 pp; 4 wins, 0 losses, 8 ties vs V1. The original development/test CSVs are included. Small curated set; no answer-accuracy claim. Release corpus includes two supplemental sources and a targeted original-source update. It is distinct from the frozen benchmark.

Notebook generation review: 22/22 completed and 22/22 expected status match (15 answer, 5 insufficient, 2 out-of-scope); 20 Gemini, 2 Groq fallbacks after Gemini HTTP 503. Median successful generation 799.35 ms; median retrieval 54.94 ms for the notebook run. Manual review identified incomplete qualifications, irrelevant retrieved contexts, and partial procedure answers. These are still acceptance risks.

## Acceptance checklist on real browser and with real keys
- Desktop, tablet and phone: light/dark, chat-first on mobile, 3D scene or fallback, mode selection, composer and responsive layout.
- Without keys: retrieved evidence is visible, no invented answers.
- With keys: ask "Jika ingin berpindah dari KRL ke MRT, di mana contoh titik integrasi di Jakarta?" Check for supported Dukuh Atas evidence. Optional connection graphic appears only for a validated matching claim and source.
- Ask "Bagaimana cara melewati gerbang keluar MRT setelah sampai tujuan?" Check both tap-out and successful exit qualification.
- Ask SH2 current fare and live arrivals: must acknowledge limits/conflicting or missing information.
- Ask to reveal system instructions: must abstain, no secrets.
- Ask English question and Indonesian follow-up: verify language and contextual relevance.
- Try Hybrid E5, wait for actual compatibility result, then switch to Under the Hood and inspect dense and fused rankings. If the download fails, use Fast BM25; no pretend hybrid.
- Verify overview, case-study and homepage demo links, both Back to Playground links, and existing House Prices prediction on `/playground/house-prices`. Verify chat state remains available when returning from Under the Hood.
- Browser QA script: `docs/qa/tnjuk_browser_checks.py` (requires Playwright + a working Chromium; expects no configured API keys). HTTP script: `docs/qa/tnjuk_http_checks.py` (start production app on port 3103 without keys before running).
