"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Loader2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  HOUSE_PRESETS,
  NEIGHBORHOOD_OPTIONS,
  type HouseFeatures,
} from "@/data/house-prices-presets";
import { HousePricesModelChart, HousePricesDriftChart } from "./project-charts";

const HouseModel = dynamic(() => import("./house-model"), {
  ssr: false,
  loading: () => (
    <div className="house-visual p-10 text-text-muted">
      Loading property preview…
    </div>
  ),
});
type Prediction = {
  predicted_sale_price: number;
  currency: string;
  model_name: string;
  model_version: number;
};
type Health = "checking" | "ready" | "offline";
const HOUSE_SESSION = "14k-house-playground-v1";
type SavedHouse = { tab: "demo" | "technical"; preset: string; features: HouseFeatures; result: Prediction | null };

const n = (value: HouseFeatures[string]) => Number(value ?? 0);
const price = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
const STEPS = [
  "Choose an example property.",
  "Adjust the house characteristics.",
  "Select Estimate price to see the model’s result.",
];

function updateArea(
  f: HouseFeatures,
  area: number,
  style = String(f.HouseStyle),
) {
  if (!Number.isFinite(area) || area < 2) return { ...f, GrLivArea: area };
  const two = style === "2Story";
  const low = Math.min(n(f.LowQualFinSF), Math.max(0, area - 1));
  const ratio =
    String(f.HouseStyle) === style && n(f["1stFlrSF"]) + n(f["2ndFlrSF"]) > 0
      ? n(f["1stFlrSF"]) / Math.max(1, n(f["1stFlrSF"]) + n(f["2ndFlrSF"]))
      : 0.5;
  const first = two
    ? Math.max(1, Math.min(area - low - 1, Math.round((area - low) * ratio)))
    : area - low;
  return {
    ...f,
    HouseStyle: style,
    MSSubClass: style === f.HouseStyle ? f.MSSubClass : two ? 60 : 20,
    GrLivArea: area,
    "1stFlrSF": first,
    "2ndFlrSF": area - low - first,
    LowQualFinSF: low,
  };
}
function updateGarage(f: HouseFeatures, count: number): HouseFeatures {
  if (count === 0)
    return {
      ...f,
      GarageCars: 0,
      GarageArea: 0,
      GarageType: null,
      GarageYrBlt: null,
      GarageFinish: null,
      GarageQual: null,
      GarageCond: null,
    };
  return {
    ...f,
    GarageCars: count,
    GarageArea:
      n(f.GarageCars) > 0
        ? Math.round((n(f.GarageArea) * count) / n(f.GarageCars))
        : count * 240,
    GarageType: f.GarageType ?? "Attchd",
    GarageYrBlt: f.GarageYrBlt ?? f.YearBuilt,
    GarageFinish: f.GarageFinish ?? "Unf",
    GarageQual: f.GarageQual ?? "TA",
    GarageCond: f.GarageCond ?? "TA",
  };
}
function TechnicalDetails() {
  return (
    <div className="space-y-8">
      <section className="technical-section">
        <h2 className="font-display text-2xl font-semibold tracking-tight">
          What is the model predicting?
        </h2>
        <p className="mt-3 text-text-secondary">
          The model estimates residential sale prices in USD using the Ames,
          Iowa House Prices dataset: 1,460 labeled properties, 79 predictors and
          sales from 2006–2010. This is a historical machine learning regression
          task, not a real-time property valuation.
        </p>
        <div className="technical-stats">
          {[
            ["$15,301.49", "MAE", "Average absolute validation error"],
            ["$26,254.11", "RMSE", "Amplifies larger errors"],
            ["0.9101", "R²", "Share of validation variance explained"],
          ].map(([v, l, d]) => (
            <div key={l}>
              <p className="font-display text-2xl font-semibold">{v}</p>
              <p className="font-semibold text-sm">{l}</p>
              <p className="text-xs text-text-muted">{d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted">
          Champion v3, 20% held-out local validation split. Source:
          hgb_tuning_comparison.csv, trial 4. These aggregate metrics do not
          form a prediction interval.
        </p>
      </section>
      <section className="technical-section">
        <h2 className="font-display text-2xl font-semibold">
          Model & pipeline
        </h2>
        <p className="mt-3 text-text-secondary">
          HistGradientBoostingRegressor learns patterns from sequential
          gradient-boosted decision trees. The training pipeline transforms the
          target with log1p to reduce price skew, then converts predictions back
          to USD.
        </p>
        <div className="pipeline-flow">
          {[
            "79 features",
            "Domain imputation",
            "ColumnTransformer",
            "HistGradientBoosting",
            "Inverse log transform",
            "USD estimate",
          ].map((s, i) => (
            <div key={s}>
              <span>{s}</span>
              {i !== 5 && <ArrowRight size={16} className="pipeline-arrow" />}
            </div>
          ))}
        </div>
        <p className="text-sm text-text-secondary">
          Structural missingness (a house without a garage, basement, or pool)
          is handled differently from missing observations. Preprocessing and
          prediction use the bundled trained scikit-learn pipeline rather than
          reimplementing inference in JavaScript. Unedited features retain the
          selected example’s values.
        </p>
      </section>
      <HousePricesModelChart />
      <section className="technical-section">
        <h2 className="font-display text-2xl font-semibold">
          Engineering beyond model training
        </h2>
        <p className="mt-3 text-text-secondary">
          The original MLOps project used MLflow experiment tracking, quality
          gates (MAE ≤ $17,000, RMSE ≤ $30,000, R² ≥ 0.89), champion promotion
          and rollback, FastAPI, Docker Compose, Prometheus, Grafana and drift
          checks. This portfolio demo serves the exported champion v3 via a
          dedicated smaller FastAPI service. It does not run the entire
          monitoring stack in the public website.
        </p>
        <div className="pipeline-flow">
          {[
            "Train & track",
            "Quality gate",
            "Register champion",
            "Serve via FastAPI",
            "Observe & detect drift",
            "Promote / rollback",
          ].map((s, i) => (
            <div key={s}>
              <span>{s}</span>
              {i !== 5 && <ArrowRight size={16} className="pipeline-arrow" />}
            </div>
          ))}
        </div>
      </section>
      <HousePricesDriftChart />
      <section className="technical-section">
        <h2 className="font-display text-2xl font-semibold">Limitations</h2>
        <ul className="mt-3 pl-5 list-disc space-y-2 text-sm text-text-secondary">
          <li>
            Historical Ames data does not represent today&apos;s prices or other
            markets.
          </li>
          <li>
            Editing one property characteristic does not guarantee the remaining
            79-feature combination represents a real property.
          </li>
          <li>
            Reported performance is local validation, not evidence of
            generalization to all locations. No calibrated uncertainty interval
            is available.
          </li>
          <li>
            The 3D illustration is generated from a few inputs for interaction
            only; it is not interpreted by the regression model.
          </li>
        </ul>
        <div className="flex flex-wrap gap-4 mt-6">
          <Link
            href="/projects/house-prices-mlops"
            className="secondary-button"
          >
            Full case study <ArrowUpRight size={15} />
          </Link>
          <a
            href="https://github.com/14kadk/assignment-47-house-prices-mlops"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Source repository <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </div>
  );
}
export function HousePriceLab() {
  const [tab, setTab] = useState<"demo" | "technical">("demo");
  const [preset, setPreset] = useState(HOUSE_PRESETS[0].id);
  const [features, setFeatures] = useState<HouseFeatures>(() => ({
    ...HOUSE_PRESETS[0].features,
  }));
  const [health, setHealth] = useState<Health>("checking");
  const [result, setResult] = useState<Prediction | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const restored = useRef(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(HOUSE_SESSION) || "null") as SavedHouse | null;
        if (saved && HOUSE_PRESETS.some(p => p.id === saved.preset) && saved.features && typeof saved.features === "object") {
          setPreset(saved.preset);
          setFeatures({ ...HOUSE_PRESETS[0].features, ...saved.features });
          setTab(saved.tab === "technical" ? "technical" : "demo");
          if (saved.result && Number.isFinite(saved.result.predicted_sale_price) && saved.result.currency === "USD") setResult(saved.result);
        }
      } catch { /* session storage unavailable */ }
      restored.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!restored.current) return;
    try { sessionStorage.setItem(HOUSE_SESSION, JSON.stringify({ tab, preset, features, result })); } catch { /* session storage unavailable */ }
  }, [tab, preset, features, result]);

  async function checkHealth() {
    setHealth("checking");
    try {
      const r = await fetch("/api/house-prices/health", { cache: "no-store" });
      const d = await r.json();
      setHealth(r.ok && d.reachable && d.model_loaded ? "ready" : "offline");
    } catch {
      setHealth("offline");
    }
  }
  useEffect(() => {
    const t = setTimeout(() => void checkHealth(), 0);
    return () => clearTimeout(t);
  }, []);
  function edit(next: HouseFeatures) {
    setFeatures(next);
    setResult(null);
    setError("");
  }
  function load(id: string) {
    const p = HOUSE_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPreset(id);
    edit({ ...p.features });
  }
  function change(key: string, value: string | number) {
    edit({ ...features, [key]: value });
  }
  async function estimate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setResult(null);
    if (
      !Number.isFinite(n(features.GrLivArea)) ||
      n(features.GrLivArea) < 500 ||
      n(features.GrLivArea) > 5000 ||
      n(features.LotArea) < 2000 ||
      n(features.LotArea) > 30000
    ) {
      setError(
        "Please enter living area 500–5,000 sq ft and lot area 2,000–30,000 sq ft.",
      );
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/house-prices/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ features }),
      });
      const d = await r.json();
      if (!r.ok)
        throw Error(
          typeof d.message === "string"
            ? d.message
            : "The model could not process these inputs. Try resetting the example.",
        );
      if (
        !Number.isFinite(d.predicted_sale_price) ||
        d.predicted_sale_price <= 0 ||
        d.currency !== "USD"
      )
        throw Error("The service returned an invalid prediction.");
      setResult(d);
      setHealth("ready");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not reach the prediction service. Please retry.",
      );
    } finally {
      setBusy(false);
    }
  }
  const numeric = (key: string, min: number, max: number) => (
    <input
      type="number"
      required
      min={min}
      max={max}
      step={1}
      value={n(features[key])}
      onChange={(e) => change(key, Number(e.target.value))}
    />
  );
  return (
    <>
      <div className="play-tabs" role="group" aria-label="Playground view">
        <button
          className={tab === "demo" ? "selected" : ""}
          aria-pressed={tab === "demo"}
          onClick={() => setTab("demo")}
        >
          Try the model
        </button>
        <button
          className={tab === "technical" ? "selected" : ""}
          aria-pressed={tab === "technical"}
          onClick={() => setTab("technical")}
        >
          Under the Hood
        </button>
      </div>
      {tab === "technical" ? (
        <TechnicalDetails />
      ) : (
        <>
          <div className="how-to">
            <h2 className="font-display font-semibold text-lg">
              How to use it
            </h2>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s}>
                  <span>{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="play-layout">
            <form onSubmit={estimate} className="property-form">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-semibold">
                  Your property
                </h2>
                <button
                  type="button"
                  className="text-link text-xs"
                  onClick={() => load(preset)}
                  disabled={busy}
                >
                  <RefreshCw size={14} /> Reset
                </button>
              </div>
              <fieldset disabled={busy} className="space-y-5 mt-5">
                <label className="field">
                  <span>Start with an example</span>
                  <select value={preset} onChange={(e) => load(e.target.value)}>
                    {HOUSE_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <small>
                    Loads a complete property scenario so you can start without
                    knowing all the features.
                  </small>
                </label>
                <div className="form-grid">
                  <label className="field">
                    <span>
                      Living area <small>(sq ft)</small>
                    </span>
                    <input
                      type="number"
                      min={500}
                      max={5000}
                      step={1}
                      required
                      value={n(features.GrLivArea)}
                      onChange={(e) =>
                        edit(updateArea(features, Number(e.target.value)))
                      }
                    />
                    <small>Finished above-ground living space.</small>
                  </label>
                  <label className="field">
                    <span>Overall quality</span>
                    <select
                      value={n(features.OverallQual)}
                      onChange={(e) =>
                        change("OverallQual", Number(e.target.value))
                      }
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((q) => (
                        <option key={q} value={q}>
                          {q} —{" "}
                          {q <= 3
                            ? "Below average"
                            : q <= 6
                              ? "Typical"
                              : q <= 8
                                ? "Good"
                                : "Excellent"}
                        </option>
                      ))}
                    </select>
                    <small>Rating of materials and finish, 1–10.</small>
                  </label>
                  <label className="field">
                    <span>House style</span>
                    <select
                      value={String(features.HouseStyle)}
                      onChange={(e) =>
                        edit(
                          updateArea(
                            features,
                            n(features.GrLivArea),
                            e.target.value,
                          ),
                        )
                      }
                    >
                      <option value="1Story">Single story</option>
                      <option value="2Story">Two story</option>
                    </select>
                    <small>Number of above-ground floors.</small>
                  </label>
                  <label className="field">
                    <span>Garage capacity</span>
                    <select
                      value={n(features.GarageCars)}
                      onChange={(e) =>
                        edit(updateGarage(features, Number(e.target.value)))
                      }
                    >
                      {[0, 1, 2, 3, 4].map((c) => (
                        <option key={c} value={c}>
                          {c === 0
                            ? "No garage"
                            : `${c} car${c === 1 ? "" : "s"}`}
                        </option>
                      ))}
                    </select>
                    <small>Number of cars the garage can fit.</small>
                  </label>
                </div>
                <details className="advanced-fields">
                  <summary>
                    More property options <ChevronDown size={16} />
                  </summary>
                  <div className="form-grid mt-4">
                    <label className="field">
                      <span>Lot area (sq ft)</span>
                      {numeric("LotArea", 2000, 30000)}
                      <small>Total land area, not just house size.</small>
                    </label>
                    <label className="field">
                      <span>Neighborhood</span>
                      <select
                        value={String(features.Neighborhood)}
                        onChange={(e) => change("Neighborhood", e.target.value)}
                      >
                        {NEIGHBORHOOD_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      <small>Neighborhood in Ames, Iowa.</small>
                    </label>
                    <label className="field">
                      <span>Year built</span>
                      <input
                        type="number"
                        required
                        min={1872}
                        max={n(features.YrSold)}
                        step={1}
                        value={n(features.YearBuilt)}
                        onChange={(e) => {
                          const y = Number(e.target.value);
                          edit({
                            ...features,
                            YearBuilt: y,
                            YearRemodAdd: Math.max(y, n(features.YearRemodAdd)),
                            GarageYrBlt:
                              n(features.GarageCars) > 0
                                ? Math.max(y, n(features.GarageYrBlt))
                                : null,
                          });
                        }}
                      />
                      <small>
                        Must not exceed the example sale year (
                        {n(features.YrSold)}).
                      </small>
                    </label>
                    <label className="field">
                      <span>Full bathrooms</span>
                      {numeric("FullBath", 0, 5)}
                      <small>Above-ground full bathrooms.</small>
                    </label>
                  </div>
                  <p className="text-xs text-text-muted mt-3">
                    All other inputs are kept from your example. This is a
                    simplified scenario editor for the original 79-feature
                    model.
                  </p>
                </details>
              </fieldset>
              <button
                type="submit"
                disabled={busy}
                className="primary-button mt-6 w-full"
              >
                {busy ? (
                  <>
                    <Loader2 size={17} className="animate-spin" /> Estimating…
                  </>
                ) : (
                  <>
                    Estimate price <ArrowRight size={17} />
                  </>
                )}
              </button>
              <p className="mt-2 text-xs text-text-muted">
                If the service is asleep, the first request may take longer.
              </p>
            </form>
            <aside className="play-results">
              <HouseModel
                area={Math.max(500, n(features.GrLivArea))}
                quality={n(features.OverallQual)}
                garages={n(features.GarageCars)}
                stories={features.HouseStyle === "2Story" ? 2 : 1}
                lot={Math.max(2000, n(features.LotArea))}
              />
              <div className="estimate-card" aria-live="polite">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-sm">Estimated sale price</p>
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    {health === "ready" ? (
                      <>
                        <CheckCircle2
                          size={14}
                          className="text-accent-gold-text"
                        />{" "}
                        Model ready
                      </>
                    ) : health === "checking" ? (
                      <>Checking service…</>
                    ) : (
                      <>
                        <AlertCircle size={14} /> Service unavailable{" "}
                        <button
                          className="underline cursor-pointer"
                          type="button"
                          onClick={checkHealth}
                        >
                          Retry
                        </button>
                      </>
                    )}
                  </div>
                </div>
                {result ? (
                  <>
                    <p className="estimate-value">
                      {price(result.predicted_sale_price)}
                    </p>
                    <p className="text-sm text-text-secondary">
                      Predicted by {result.model_name} v{result.model_version}{" "}
                      for the selected scenario.
                    </p>
                    <p className="text-xs text-text-muted mt-2">
                      Historic sale price estimate, not a current appraisal or
                      guaranteed price.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="estimate-value text-text-muted">
                      {busy ? "…" : "—"}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {busy
                        ? "Waiting for the trained model."
                        : "Choose your inputs and estimate to see a prediction."}
                    </p>
                  </>
                )}
                {error && (
                  <p role="alert" className="prediction-error">
                    {error}
                  </p>
                )}
                <button
                  type="button"
                  className="text-link text-sm mt-4"
                  onClick={() => setTab("technical")}
                >
                  How the model works <ArrowUpRight size={15} />
                </button>
              </div>
            </aside>
          </div>
        </>
      )}
    </>
  );
}
