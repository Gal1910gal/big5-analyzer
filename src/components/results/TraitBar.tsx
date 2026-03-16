"use client";
import { useState } from "react";
import { clsx } from "clsx";
import { ChevronDown, ChevronUp, Mic, CheckCircle, Users, Heart, AlertCircle } from "lucide-react";
import type { TraitScore } from "@/types/analysis";
import { useLanguage } from "@/hooks/useLanguage";

const TRAIT_CONFIG = {
  openness: { color: "#8b5cf6", bg: "bg-purple-50", Icon: Mic, iconColor: "text-purple-400" },
  conscientiousness: { color: "#3b82f6", bg: "bg-blue-50", Icon: CheckCircle, iconColor: "text-blue-400" },
  extraversion: { color: "#f97316", bg: "bg-orange-50", Icon: Users, iconColor: "text-orange-400" },
  agreeableness: { color: "#22c55e", bg: "bg-green-50", Icon: Heart, iconColor: "text-green-400" },
  neuroticism: { color: "#ef4444", bg: "bg-red-50", Icon: AlertCircle, iconColor: "text-red-400" },
};

interface TraitBarProps {
  traitKey: keyof typeof TRAIT_CONFIG;
  label: string;
  data: TraitScore;
}

export function TraitBar({ traitKey, label, data }: TraitBarProps) {
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();
  const { color, bg, Icon, iconColor } = TRAIT_CONFIG[traitKey];

  return (
    <div className={clsx("rounded-xl border border-gray-100 overflow-hidden", expanded && bg)}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        )}

        <div className="flex-1 text-start">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-700 text-sm">{label}</span>
              <span className="text-xs text-gray-400">{t.traits.confidence}: {data.confidence}%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">100 / {data.score}</span>
              <span className="text-xs text-gray-300">0</span>
            </div>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${data.score}%`, backgroundColor: color }}
            />
          </div>
        </div>

        <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0", bg)}>
          <Icon className={clsx("w-4 h-4", iconColor)} />
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              {t.traits.indicators}
            </p>
            <ul className="space-y-1">
              {data.indicators.map((ind, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span style={{ color }} className="mt-0.5">•</span>
                  {ind}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              {t.traits.description}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">{data.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
