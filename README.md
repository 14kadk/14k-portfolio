# 14K — Akbar Dwi Kurniawan · Version B

Data. Intelligence. Engineering.

Independent hybrid Next.js portfolio with a genuine House Prices MLOps inference Playground and TNJUK public transport RAG Playground. This version is a separate working copy of the supplied Version A; the original is not modified.

## Run locally (Windows PowerShell)

Extract the ZIP into a **new folder**. Open that folder in VS Code or Antigravity. Use two normal terminal windows, not an AI agent.

**Prerequisites:** Node.js 22 LTS or later compatible with the pinned Next.js version, and Python 3.11 or 3.12. Check with `node --version`, `npm --version`, and `py --version`.

### Terminal 1 — inference API

From the extracted `14K-Version-B` root:

```powershell
cd inference-service
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8001
```

If Python 3.11 is not installed but 3.12 is, use `py -3.12 -m venv .venv` instead. Wait for "Application startup complete". The bundled trained champion artifact is loaded automatically; no retraining or Docker is required for the portfolio demo.

Visit http://127.0.0.1:8001/health — expect `"model_loaded": true` and `"model_version": 3`.

### Terminal 2 — website

Open a second terminal at the project root:

```powershell
cd website
Copy-Item .env.example .env.local
npm ci
npm run dev -- --port 3001 --hostname 127.0.0.1
```

Open http://127.0.0.1:3001. The ports 3001 and 8001 avoid the original Version A's default ports. Leave both terminals running. Stop each with Ctrl+C.

Set `INFERENCE_API_URL` in `website/.env.local` if the backend port differs. For a production local test, stop the dev server, then run `npm run lint`, `npm run build`, and `npm run start -- --port 3001 --hostname 127.0.0.1`.

## TNJUK V2

The Interactive Playground overview lives at `/playground` and lists real demos from the project registry. House Prices is available at `/playground/house-prices` (the legacy `/lab` redirects there), and TNJUK at `/playground/tnjuk`. Both demos have separate interactive and Under the Hood views. Its server-side generation runs in Next.js and uses the existing Vercel website project. See [TNJUK deployment and acceptance checks](docs/TNJUK_DEPLOYMENT.md) for keys, free-tier caveats, actual metrics and deployment steps. The existing House Prices service is unchanged.

## What is inside?

- Homepage — signature animation, circular portrait, about, experience, five featured projects, technical skills and contact.
- Project collection and independent case-study pages with authentic evaluation evidence.
- Playground — guided property editor, reactive Three.js illustration, real FastAPI inference and technical explanation.
- Compact inference service — exported champion v3 `model.skops`, feature schema and original preprocessing.
- Render deployment definition, locked environment dependencies, source documentation.

```text
14K-Version-B/
├── website/                   # Next.js + TypeScript frontend
│   ├── src/app/                # Homepage, detail pages, Playground, API proxy
│   ├── src/components/         # Reusable UI + Three.js property model
│   ├── src/data/               # Profile, project registry, prediction presets
│   └── public/                 # Portrait, CV, original project visuals
├── inference-service/          # FastAPI, preprocessing, model artifacts, tests
├── docs/                      # Version B architecture, source evidence and QA
├── render.yaml
└── README.md
```

## Deploy (only after local review)

1. Create a new GitHub repository, push the extracted source from the root. Never commit local environment files, private datasets, virtual environments, API keys or generated build directories. The owner has approved including the original public CV, which contains contact information.
2. On Render, create a Blueprint or Docker web service with `inference-service` as Root Directory, Dockerfile from that directory, `/health` health check, and an appropriate plan. The root `render.yaml` is a starting configuration; replace its placeholder allowed origin with the actual deployed frontend URL. Confirm the chosen service plan and account limits before deployment.
3. Open the backend's HTTPS `/health` URL and confirm the model is loaded.
4. Import the same repository into Vercel, set framework Next.js and Root Directory `website`. Add server-side `INFERENCE_API_URL` pointing to the Render HTTPS base URL (no trailing endpoint), plus `NEXT_PUBLIC_SITE_URL` with the frontend HTTPS URL. Optionally configure `NEXT_PUBLIC_FORMSPREE_ENDPOINT`; otherwise the direct email fallback is available.
5. Deploy and verify the real prediction, public CV, LinkedIn, each case study, incognito, mobile and both themes. Update the allowed origin after obtaining the final URL.

No external deployment was performed during this revision. The public demo requires both services. A sleeping or unavailable backend will show an honest error and retry option rather than a fake prediction.

## Update your portfolio

- Edit `website/src/data/profile.ts` for profile, experience, social links and skills.
- Edit `website/src/data/projects.ts` to add/edit a case study, real evidence, metrics and links. Set its `demoStatus` to `interactive-ready` and `demoPath` to a real route only after implementing/testing the demo; the Playground overview picks up the entry automatically. Add optional `demoTitle` and `demoDescription` for the overview and a cover in `website/src/data/project-covers.ts`.
- Put approved images in `website/public/projects/`; use paths beginning `/projects/`.
- Replace `website/public/documents/cv.pdf` with your latest approved CV.
- Design tokens are in `website/src/app/globals.css`; the original logo geometry is in `website/src/components/brand-mark.tsx`.
- The Playground's visible controls edit a complete example property; the API performs the actual prediction. The 3D visualization is illustrative, not an additional model or input.
- See `docs/ARCHITECTURE.md` and `docs/QA.md` for the implementation and verification summary. Original Version A documents are retained as reference, not as claims about Version B.

## Run backend tests

In `inference-service`, install development test dependencies into the same virtual environment:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest -q
```

The original training/registry/monitoring system remains documented in [the House Prices repository](https://github.com/14kadk/assignment-47-house-prices-mlops); the portfolio deploys its exported prediction artifact, not the entire MLOps stack.
