"use client";
import { Card } from "@/components/ui/Card";
import { RadarChart } from "./RadarChart";
import { TraitBar } from "./TraitBar";
import { useLanguage } from "@/hooks/useLanguage";
import type { AnalysisResult } from "@/types/analysis";
import { clsx } from "clsx";

interface LeftPanelProps {
  result: AnalysisResult;
}

const CONFIDENCE_COLOR = {
  High: "bg-green-500",
  Medium: "bg-amber-400",
  Low: "bg-red-400",
};

const TRAIT_KEYS = [
  "openness",
  "conscientiousness",
  "extraversion",
  "agreeableness",
  "neuroticism",
] as const;

export function LeftPanel({ result }: LeftPanelProps) {
  const { t } = useLanguage();
  const traitLabels = t.traits;
  const traitLabelMap: Record<string, string> = {
    openness: traitLabels.openness,
    conscientiousness: traitLabels.conscientiousness,
    extraversion: traitLabels.extraversion,
    agreeableness: traitLabels.agreeableness,
    neuroticism: traitLabels.neuroticism,
  };

  const { level, percentage } = result.overall_confidence;
  const confidenceLabel =
    level === "High" ? t.results.high : level === "Medium" ? t.results.medium : t.results.low;

  return (
    <div className="space-y-4">
      {/* Radar card */}
      <Card>
        <RadarChart big5={result.big5} />
      </Card>

      {/* Overall confidence */}
      <Card>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">{t.results.confidence}</span>
          <span
            className={clsx(
              "px-3 py-0.5 rounded-full text-xs font-bold text-white",
              CONFIDENCE_COLOR[level]
            )}
          >
            {confidenceLabel}
          </span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-1">
          <div
            className={clsx("h-full rounded-full transition-all duration-700", CONFIDENCE_COLOR[level])}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-end text-xs text-gray-400">{percentage}%</p>
      </Card>

      {/* Trait bars */}
      <div className="space-y-2">
        {TRAIT_KEYS.map((key) => (
          <TraitBar
            key={key}
            traitKey={key}
            label={traitLabelMap[key]}
            data={result.big5[key]}
          />
        ))}
      </div>
    </div>
  );
}
