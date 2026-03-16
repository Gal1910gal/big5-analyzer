"use client";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/hooks/useLanguage";
import type { AestheticMetrics as AestheticMetricsType } from "@/types/analysis";
import type { Translations } from "@/i18n/he";

interface AestheticMetricsProps {
  metrics: AestheticMetricsType;
}

const METRIC_KEYS: Array<keyof AestheticMetricsType> = [
  "professionalism",
  "accessibility",
  "authority",
  "authenticity",
  "aesthetic_quality",
  "contrast",
  "sharpness",
  "color_harmony",
  "simplicity",
  "composition_score",
];

const COLORS: Record<keyof AestheticMetricsType, string> = {
  professionalism: "#3b82f6",
  accessibility: "#22c55e",
  authority: "#8b5cf6",
  authenticity: "#f97316",
  aesthetic_quality: "#14b8a6",
  contrast: "#6366f1",
  sharpness: "#ec4899",
  color_harmony: "#f59e0b",
  simplicity: "#84cc16",
  composition_score: "#0ea5e9",
};

export function AestheticMetrics({ metrics }: AestheticMetricsProps) {
  const { t } = useLanguage();
  const aestheticT = t.aesthetic as Record<string, string>;

  return (
    <Card>
      <h3 className="font-semibold text-gray-700 mb-4">{t.aesthetic.title}</h3>
      <div className="space-y-2">
        {METRIC_KEYS.map((key) => {
          const value = metrics[key] ?? 0;
          const label = aestheticT[key] ?? key;
          const color = COLORS[key];
          return (
            <div key={key}>
              <div className="flex justify-between mb-0.5">
                <span className="text-xs text-gray-500">{label}</span>
                <span className="text-xs font-semibold text-gray-700">{value}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${value}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
