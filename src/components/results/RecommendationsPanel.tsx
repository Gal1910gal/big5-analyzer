"use client";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/hooks/useLanguage";
import type { Recommendations } from "@/types/analysis";

interface RecommendationsPanelProps {
  recommendations: Recommendations;
  ageEstimation?: { range: string; confidence: number };
  socialPresence?: {
    orientation: string;
    formality: string;
    proximity: string;
    openness_vibe: string;
  };
}

export function RecommendationsPanel({ recommendations, ageEstimation, socialPresence }: RecommendationsPanelProps) {
  const { t } = useLanguage();

  const hasContent =
    (recommendations.image_improvements?.length ?? 0) > 0 ||
    (recommendations.communication_tips?.length ?? 0) > 0 ||
    (recommendations.profile_messaging?.length ?? 0) > 0 ||
    ageEstimation ||
    socialPresence;

  if (!hasContent) return null;

  const spT = t.social;
  const orientationValues = spT.orientationValues as Record<string, string>;
  const formalityValues = spT.formalityValues as Record<string, string>;
  const proximityValues = spT.proximityValues as Record<string, string>;
  const vibeValues = spT.vibeValues as Record<string, string>;

  return (
    <Card>
      <h3 className="font-semibold text-gray-700 mb-4">{t.recommendations.title}</h3>

      <div className="space-y-4">
        {recommendations.image_improvements && recommendations.image_improvements.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              📸 {t.recommendations.image}
            </p>
            <ul className="space-y-1.5">
              {recommendations.image_improvements.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-teal-500 mt-0.5 shrink-0">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}

        {recommendations.communication_tips && recommendations.communication_tips.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              💬 {t.recommendations.communication}
            </p>
            <ul className="space-y-1.5">
              {recommendations.communication_tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-blue-500 mt-0.5 shrink-0">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}

        {recommendations.profile_messaging && recommendations.profile_messaging.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              🎯 {t.recommendations.profile}
            </p>
            <ul className="space-y-1.5">
              {recommendations.profile_messaging.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-purple-500 mt-0.5 shrink-0">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}

        {ageEstimation && (
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-400 mb-1">{t.personality.ageRange}</p>
            <p className="text-sm font-semibold text-gray-700">
              {ageEstimation.range} {t.personality.ageYears}
              <span className="ms-2 text-xs font-normal text-gray-400">
                ({t.personality.mbtiConfidence}: {ageEstimation.confidence}%)
              </span>
            </p>
          </div>
        )}

        {socialPresence && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              👁 {spT.title}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: spT.orientation, value: orientationValues[socialPresence.orientation] ?? socialPresence.orientation },
                { label: spT.formality, value: formalityValues[socialPresence.formality] ?? socialPresence.formality },
                { label: spT.proximity, value: proximityValues[socialPresence.proximity] ?? socialPresence.proximity },
                { label: spT.vibe, value: vibeValues[socialPresence.openness_vibe] ?? socialPresence.openness_vibe },
              ].map(({ label, value }) => (
                <div key={label} className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-400">{label}</p>
                  <p className="text-xs font-semibold text-gray-700">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
