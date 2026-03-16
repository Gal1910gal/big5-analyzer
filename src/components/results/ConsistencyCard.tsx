"use client";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/hooks/useLanguage";
import type { PersonaConsistency } from "@/types/analysis";
import { clsx } from "clsx";

interface ConsistencyCardProps {
  consistency: PersonaConsistency;
}

const LABEL_COLORS = {
  high: "text-green-600 bg-green-100",
  medium: "text-amber-600 bg-amber-100",
  low: "text-red-600 bg-red-100",
};

const BAR_COLORS = {
  high: "#22c55e",
  medium: "#f59e0b",
  low: "#ef4444",
};

export function ConsistencyCard({ consistency }: ConsistencyCardProps) {
  const { t } = useLanguage();
  const ct = t.consistency;

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-700">{ct.title}</h3>
          <p className="text-xs text-gray-400">{ct.subtitle}</p>
        </div>
        <span
          className={clsx(
            "px-3 py-1 rounded-full text-sm font-semibold",
            LABEL_COLORS[consistency.label]
          )}
        >
          {ct[consistency.label]}
        </span>
      </div>

      {/* Score bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-xs text-gray-500">{ct.score}</span>
          <span className="text-sm font-bold text-gray-700">{consistency.score}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${consistency.score}%`,
              backgroundColor: BAR_COLORS[consistency.label],
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-xs text-blue-400 mb-1">{ct.visualPersona}</p>
          <p className="text-sm font-medium text-blue-700">{consistency.visual_persona}</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <p className="text-xs text-purple-400 mb-1">{ct.writtenPersona}</p>
          <p className="text-sm font-medium text-purple-700">{consistency.written_persona}</p>
        </div>
      </div>

      {consistency.gap_description && (
        <div className="bg-gray-50 rounded-lg p-3 mb-3">
          <p className="text-xs text-gray-400 mb-1">{ct.gap}</p>
          <p className="text-sm text-gray-700">{consistency.gap_description}</p>
        </div>
      )}

      {consistency.gap_areas.length > 0 && (
        <div>
          <p className="text-xs text-gray-400 mb-1.5">{ct.gapAreas}</p>
          <div className="flex flex-wrap gap-1.5">
            {consistency.gap_areas.map((area, i) => (
              <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                {area}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
