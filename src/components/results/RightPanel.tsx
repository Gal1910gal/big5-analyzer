"use client";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ColorSwatches } from "./ColorSwatches";
import { EvidenceBase } from "./EvidenceBase";
import { useLanguage } from "@/hooks/useLanguage";
import type { AnalysisResult, AnalysisMetadata } from "@/types/analysis";
import Image from "next/image";

interface RightPanelProps {
  result: AnalysisResult;
  metadata: AnalysisMetadata;
}

export function RightPanel({ result, metadata }: RightPanelProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      {/* Image preview card */}
      {metadata.image_preview_url && (
        <Card padding={false}>
          <div className="relative">
            <div className="relative w-full h-72 overflow-hidden rounded-t-2xl">
              <Image
                src={metadata.image_preview_url}
                alt="analyzed"
                fill
                className="object-contain bg-black/5"
              />
            </div>

            {/* Face badge */}
            {metadata.face_count !== undefined && (
              <div className="absolute top-3 end-3">
                <Badge variant={metadata.face_count > 0 ? "green" : "gray"}>
                  ✓ {metadata.face_count > 0
                    ? `${metadata.face_count} ${t.results.facesDetected}`
                    : t.results.noFace}
                </Badge>
              </div>
            )}
          </div>

          <div className="p-4 space-y-3">
            {/* Metadata row */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <span>⏱️</span>
                <span>{t.results.processingTime}</span>
                <span className="font-semibold text-gray-700">
                  ms {metadata.processing_time_ms}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>≡</span>
                <span>{t.results.featuresExtracted}</span>
                <span className="font-semibold text-teal-600">
                  {result.features_extracted} / {result.features_extracted}
                </span>
              </div>
            </div>

            {/* Colors */}
            {metadata.dominant_colors && metadata.dominant_colors.length > 0 && (
              <ColorSwatches colors={metadata.dominant_colors} />
            )}
          </div>
        </Card>
      )}

      {/* Text-only metadata */}
      {result.input_type === "text" && (
        <Card>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>⏱️ {t.results.processingTime}: <span className="font-semibold text-gray-700">ms {metadata.processing_time_ms}</span></span>
            <span>≡ {t.results.featuresExtracted}: <span className="font-semibold text-teal-600">{result.features_extracted}</span></span>
          </div>
        </Card>
      )}

      {/* Evidence base */}
      <EvidenceBase
        evidence={result.evidence_base}
        inputType={result.input_type}
      />

      {/* Emotional state (image) */}
      {result.emotional_state && (
        <Card>
          <h3 className="font-semibold text-gray-700 mb-3">{t.emotional.title}</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">{t.emotional.primary}</span>
              <span className="font-medium text-gray-700 capitalize">
                {result.emotional_state.primary_emotion}
              </span>
            </div>
            {result.emotional_state.secondary_emotion && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">{t.emotional.secondary}</span>
                <span className="font-medium text-gray-700 capitalize">
                  {result.emotional_state.secondary_emotion}
                </span>
              </div>
            )}
            {[
              { key: "intensity", label: t.emotional.intensity, val: result.emotional_state.intensity, color: "#f97316" },
              { key: "expressiveness", label: t.emotional.expressiveness, val: result.emotional_state.expressiveness, color: "#8b5cf6" },
              { key: "joy_level", label: t.emotional.joy, val: result.emotional_state.joy_level, color: "#22c55e" },
              { key: "positivity_score", label: t.emotional.positivity, val: result.emotional_state.positivity_score, color: "#14b8a6" },
            ].map(({ key, label, val, color }) => (
              <div key={key}>
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium text-gray-700">{val}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${val}%`, backgroundColor: color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Sentiment (text) */}
      {result.sentiment && (
        <Card>
          <h3 className="font-semibold text-gray-700 mb-3">{t.sentiment.title}</h3>
          <div className="flex items-center gap-3">
            <Badge
              variant={
                result.sentiment.overall === "positive" ? "green" :
                result.sentiment.overall === "negative" ? "red" :
                result.sentiment.overall === "mixed" ? "amber" : "gray"
              }
            >
              {(t.sentiment.values as Record<string, string>)[result.sentiment.overall] ?? result.sentiment.overall}
            </Badge>
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-0.5">
                <span className="text-gray-500">{t.sentiment.score}</span>
                <span className="font-medium text-gray-700">{result.sentiment.score}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.abs(result.sentiment.score)}%`,
                    backgroundColor: result.sentiment.score >= 0 ? "#22c55e" : "#ef4444",
                    marginInlineStart: result.sentiment.score < 0 ? "auto" : "0",
                  }}
                />
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Writing style (text) */}
      {result.writing_style && (
        <Card>
          <h3 className="font-semibold text-gray-700 mb-3">{t.writing.title}</h3>
          <div className="space-y-2">
            {[
              { label: t.writing.formality, val: result.writing_style.formality, color: "#3b82f6" },
              { label: t.writing.complexity, val: result.writing_style.complexity, color: "#8b5cf6" },
            ].map(({ label, val, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium text-gray-700">{val}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${val}%`, backgroundColor: color }} />
                </div>
              </div>
            ))}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">{t.writing.tone}</span>
              <span className="font-medium text-gray-700 capitalize">{result.writing_style.tone}</span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
