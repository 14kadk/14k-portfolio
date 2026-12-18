"use client";

import { useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  HOUSE_PRICES_DRIFT_COMPARISON,
  HOUSE_PRICES_MODEL_COMPARISON,
  IMDB_TRAINING_HISTORY,
} from "@/data/projects";
import { useTheme } from "@/components/theme-provider";

const emptySubscribe = () => () => {};

function useClientReady() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function useChartPalette() {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  return {
    bg: isDark ? "#222220" : "#FAF9F6",
    text: isDark ? "#B8B4AA" : "#52504A",
    textStrong: isDark ? "#F5F4F0" : "#141414",
    grid: isDark ? "#2C2B28" : "#DFDBD0",
    primary: isDark ? "#B85C70" : "#800020",
    gold: "#B39A68",
    mutedBar: isDark ? "#4D4A44" : "#ABA69A",
    border: isDark ? "#3E3C38" : "#C4BFB1",
  };
}

export function HousePricesModelChart() {
  const palette = useChartPalette();
  const ready = useClientReady();

  return (
    <div className="rounded-lg border border-border-subtle bg-bg-elevated p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-semibold text-text-primary">
            Validation MAE Across Candidates &amp; Quality Gate
          </h4>
          <p className="text-xs text-text-muted">
            Lower is better. Dashed threshold marks the $17,000 quality-gate limit.
          </p>
        </div>
        <span className="font-mono text-xs text-accent-gold-text">
          Source: mlflow_model_comparison.csv &amp; hgb_tuning_comparison.csv
        </span>
      </div>

      <div className="h-72 w-full">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={HOUSE_PRICES_MODEL_COMPARISON}
              layout="vertical"
              margin={{ top: 8, right: 24, left: 16, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} />
              <XAxis
                type="number"
                domain={[0, 21000]}
                tick={{ fill: palette.text, fontSize: 11 }}
                tickFormatter={(v) => `$${(Number(v) / 1000).toFixed(0)}k`}
              />
              <YAxis
                type="category"
                dataKey="model"
                width={158}
                tick={{ fill: palette.textStrong, fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  borderRadius: 6,
                  fontSize: 12,
                  color: palette.textStrong,
                }}
                formatter={(value) => [
                  `$${Number(value).toLocaleString("en-US", {
                    maximumFractionDigits: 2,
                  })}`,
                  "Validation MAE",
                ]}
              />
              <ReferenceLine
                x={17000}
                stroke={palette.gold}
                strokeDasharray="4 4"
                strokeWidth={2}
                label={{
                  value: "Gate ≤ $17k",
                  fill: palette.gold,
                  fontSize: 11,
                  position: "top",
                }}
              />
              <Bar dataKey="mae" radius={[0, 4, 4, 0]}>
                {HOUSE_PRICES_MODEL_COMPARISON.map((entry) => (
                  <Cell
                    key={entry.model}
                    fill={
                      entry.gate === "PASSED"
                        ? palette.primary
                        : palette.mutedBar
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full animate-pulse rounded bg-bg-surface" />
        )}
      </div>
    </div>
  );
}

export function HousePricesDriftChart() {
  const palette = useChartPalette();
  const ready = useClientReady();

  return (
    <div className="rounded-lg border border-border-subtle bg-bg-elevated p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-semibold text-text-primary">
            Simulated Feature Drift (PSI): Normal vs Perturbed Batch
          </h4>
          <p className="text-xs text-text-muted">
            Dashed threshold at PSI = 0.20 marks high distribution shift. Simulated evaluation only.
          </p>
        </div>
        <span className="font-mono text-xs text-accent-gold-text">
          Source: drift_report.csv (7 features)
        </span>
      </div>

      <div className="h-72 w-full">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={HOUSE_PRICES_DRIFT_COMPARISON}
              margin={{ top: 12, right: 16, left: 4, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} />
              <XAxis
                dataKey="feature"
                tick={{ fill: palette.textStrong, fontSize: 11 }}
              />
              <YAxis tick={{ fill: palette.text, fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  borderRadius: 6,
                  fontSize: 12,
                  color: palette.textStrong,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine
                y={0.2}
                stroke={palette.gold}
                strokeDasharray="4 4"
                strokeWidth={2}
              />
              <Bar
                dataKey="normalPsi"
                name="Normal Batch PSI"
                fill={palette.mutedBar}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="driftPsi"
                name="Simulated Drift PSI"
                fill={palette.primary}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full animate-pulse rounded bg-bg-surface" />
        )}
      </div>
    </div>
  );
}

export function ImdbLossChart() {
  const palette = useChartPalette();
  const ready = useClientReady();

  return (
    <div className="rounded-lg border border-border-subtle bg-bg-elevated p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-semibold text-text-primary">
            Baseline DistilBERT + LoRA Loss History
          </h4>
          <p className="text-xs text-text-muted">
            Three-epoch baseline loss trajectory prior to rank/LR tuning.
          </p>
        </div>
        <span className="font-mono text-xs text-accent-gold-text">
          Source: imdb-sentiment.ipynb cell 95
        </span>
      </div>

      <div className="h-64 w-full">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={IMDB_TRAINING_HISTORY}
              margin={{ top: 12, right: 20, left: 4, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} />
              <XAxis
                dataKey="epoch"
                tick={{ fill: palette.textStrong, fontSize: 12 }}
              />
              <YAxis
                domain={[0.3, 0.48]}
                tick={{ fill: palette.text, fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  borderRadius: 6,
                  fontSize: 12,
                  color: palette.textStrong,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="trainLoss"
                name="Training Loss"
                stroke={palette.primary}
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="validationLoss"
                name="Validation Loss"
                stroke={palette.gold}
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full animate-pulse rounded bg-bg-surface" />
        )}
      </div>
    </div>
  );
}
