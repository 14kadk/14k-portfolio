# Version B — QA report

Tested locally on 18 December 2026. The original Version A is unaffected.

## Automated verification

- Frontend lint: passed.
- Next.js production compilation and TypeScript validation: passed.
- FastAPI tests: **3 passed** (loaded champion metadata, all artifact example predictions, missing feature rejection, invalid numeric input and oversized request).
- Browser checks: **91/91 passed** using Chromium headless with real FastAPI and the Next.js production build.
- Browser coverage: desktop 1440 px, tablet 768 px and mobile 390 px; light and dark themes; reduced-motion preference; ten primary routes and legacy `/lab` redirect; zero uncaught page JavaScript errors in the check run.
- WebGL rendered the house scene; rotate and reset interactions were exercised, and scenario changes rendered updated geometry.

Detailed individual checks: [qa/results.json](qa/results.json).

## Real inference checks

Tested the same bundled champion v3 model served in FastAPI, not a static estimate or an alternative model.

| Scenario | Observed price (rounded for display) |
| --- | ---: |
| Default modern two-story preset | $205,456 |
| Same preset with living area changed to 2,500 sq ft | $256,139 |

Changing inputs clears stale displayed prices. A single-story no-garage scenario returned a valid positive prediction. The number is the model's historic USD estimate and should not be interpreted as a current valuation.

## Visual inspection

Reviewed screenshots of the homepage, full selected-project layout, dark hero, desktop and mobile Playground. Corrected the extra hamburger button that initially appeared on desktop, tightened portrait framing, and corrected the CV action's icon. Three.js now renders on demand rather than continuously while idle.

## Remaining deployment checks

Public HTTPS links, Vercel/Render account configuration and actual free-tier behavior, external Formspree submission (optional), a physical mobile device and cross-browser Safari/Firefox checks have not yet been performed. The test environment was local Chromium, including emulated mobile/tablet viewports. Browser screenshots are not bundled; the detailed test results are included. The source CV contains the owner's contact information with explicit owner approval. The source notebooks' detailed result evidence and public-safe graphics are retained, but source dataset photos with unverified redistribution permissions are omitted.

## Reproduce browser checks (optional)

Start both services using the root README. Install Python Playwright separately and its Chromium browser (`python -m pip install playwright`, `python -m playwright install chromium`), then from repository root:

```powershell
$env:PORTFOLIO_URL="http://127.0.0.1:3001"
python docs/qa/browser_checks.py
```

The script writes local screenshots and results into the QA directory. Do not commit screenshots that include personal information or unapproved content.
