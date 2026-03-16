"use client";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/hooks/useLanguage";
import type { ImageEvidenceBase, TextEvidenceBase } from "@/types/analysis";
import { clsx } from "clsx";

interface EvidenceBaseProps {
  evidence: ImageEvidenceBase | TextEvidenceBase;
  inputType: "image" | "text" | "combined";
}

function EvidenceItem({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
      <span className="text-xs text-gray-500">{label}</span>
      <span className={clsx("text-xs font-medium", highlight ? "text-teal-600" : "text-gray-700")}>
        {value}
      </span>
    </div>
  );
}

function ScoreBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="py-1.5 border-b border-gray-50 last:border-0">
      <div className="flex justify-between mb-1">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="text-xs font-medium text-gray-700">{value}%</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-teal-400 rounded-full" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function EvidenceBase({ evidence, inputType }: EvidenceBaseProps) {
  const { t } = useLanguage();

  const isImage = inputType === "image" || inputType === "combined";
  const ev = evidence as unknown as Record<string, unknown>;

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-700">{t.evidence.title}</h3>
          <p className="text-xs text-gray-400">{t.evidence.subtitle}</p>
        </div>
        <span className="text-2xl">🔍</span>
      </div>

      {isImage && (
        <div className="space-y-0">
          <EvidenceItem
            label={t.evidence.faceCount}
            value={String(ev.face_count ?? 0)}
            highlight
          />
          <EvidenceItem
            label={t.evidence.gaze}
            value={(t.evidence.gazeValues as Record<string, string>)[ev.gaze as string] ?? String(ev.gaze ?? "")}
          />
          <EvidenceItem
            label={t.evidence.smile}
            value={(t.evidence.smileValues as Record<string, string>)[ev.smile as string] ?? String(ev.smile ?? "")}
          />
          <EvidenceItem
            label={t.evidence.glasses}
            value={ev.glasses ? t.evidence.glassesYes : t.evidence.glassesNo}
          />
          <EvidenceItem
            label={t.evidence.background}
            value={(t.evidence.backgroundValues as Record<string, string>)[ev.background as string] ?? String(ev.background ?? "")}
          />
          <EvidenceItem
            label={t.evidence.imageType}
            value={(t.evidence.imageTypeValues as Record<string, string>)[ev.image_type as string] ?? String(ev.image_type ?? "")}
          />
          <EvidenceItem
            label={t.evidence.composition}
            value={(t.evidence.compositionValues as Record<string, string>)[ev.composition as string] ?? String(ev.composition ?? "")}
          />
          <EvidenceItem
            label={t.evidence.colorRichness}
            value={(t.evidence.colorRichnessValues as Record<string, string>)[ev.color_richness as string] ?? String(ev.color_richness ?? "")}
          />
          <EvidenceItem
            label={t.evidence.imageQuality}
            value={(t.evidence.qualityValues as Record<string, string>)[ev.image_quality as string] ?? String(ev.image_quality ?? "")}
            highlight
          />
          <EvidenceItem
            label={t.evidence.lighting}
            value={(t.evidence.lightingValues as Record<string, string>)[ev.lighting as string] ?? String(ev.lighting ?? "")}
          />
          <EvidenceItem
            label={t.evidence.filtersDetected}
            value={ev.filters_detected ? t.evidence.filtersYes : t.evidence.filtersNo}
          />
          <EvidenceItem
            label={t.evidence.textInImage}
            value={ev.text_in_image ? t.evidence.textInImageYes : t.evidence.textInImageNo}
          />
        </div>
      )}

      {inputType === "text" && (
        <div className="space-y-0">
          <EvidenceItem label={t.evidence.wordCount} value={String(ev.word_count ?? 0)} highlight />
          <EvidenceItem label={t.evidence.avgSentenceLength} value={`${Number(ev.avg_sentence_length ?? 0).toFixed(1)}`} />
          <EvidenceItem label={t.evidence.languageDetected} value={String(ev.language_detected ?? "")} />
          <EvidenceItem
            label={t.evidence.usesEmojis}
            value={ev.uses_emojis ? t.evidence.emojisYes : t.evidence.emojisNo}
          />
          <ScoreBar value={ev.vocabulary_richness as number ?? 0} label={t.evidence.vocabularyRichness} />
          <ScoreBar value={ev.emotional_word_ratio as number ?? 0} label={t.evidence.emotionalWordRatio} />
          <ScoreBar value={ev.formality_level as number ?? 0} label={t.evidence.formality} />
          {Array.isArray(ev.planning_words) && (ev.planning_words as string[]).length > 0 && (
            <EvidenceItem
              label={t.evidence.planningWords}
              value={(ev.planning_words as string[]).join(", ")}
            />
          )}
          {Array.isArray(ev.social_words) && (ev.social_words as string[]).length > 0 && (
            <EvidenceItem
              label={t.evidence.socialWords}
              value={(ev.social_words as string[]).join(", ")}
            />
          )}
          {typeof ev.text_length_note === "string" && ev.text_length_note && (
            <div className="mt-2 p-2 bg-amber-50 rounded-lg text-xs text-amber-600">
              ⚠️ {ev.text_length_note}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
