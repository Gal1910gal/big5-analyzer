"use client";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/hooks/useLanguage";
import type { CommunicationProfile as CommunicationProfileType } from "@/types/analysis";

interface CommunicationProfileProps {
  profile: CommunicationProfileType;
  strengths: string[];
  challenges: string[];
  howPerceived: string;
  mbti?: { type: string; confidence: number };
}

export function CommunicationProfile({
  profile,
  strengths,
  challenges,
  howPerceived,
  mbti,
}: CommunicationProfileProps) {
  const { t } = useLanguage();
  const commT = t.communication;
  const styleValues = commT.styleValues as Record<string, string>;
  const paceValues = commT.paceValues as Record<string, string>;
  const presenceValues = commT.presenceValues as Record<string, string>;
  const levelValues = commT.levelValues as Record<string, string>;

  return (
    <Card>
      <h3 className="font-semibold text-gray-700 mb-4">{commT.title}</h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">{commT.style}</p>
          <Badge variant="blue">{styleValues[profile.style] ?? profile.style}</Badge>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">{commT.pace}</p>
          <Badge variant="purple">{paceValues[profile.pace] ?? profile.pace}</Badge>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">{commT.presence}</p>
          <Badge variant="amber">{presenceValues[profile.presence] ?? profile.presence}</Badge>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">{commT.warmth}</p>
          <Badge variant={profile.interpersonal_warmth === "high" ? "green" : profile.interpersonal_warmth === "medium" ? "amber" : "gray"}>
            {levelValues[profile.interpersonal_warmth] ?? profile.interpersonal_warmth}
          </Badge>
        </div>
      </div>

      {profile.how_perceived_externally && (
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <p className="text-xs text-gray-400 mb-1">{commT.perceived}</p>
          <p className="text-sm text-gray-700">{profile.how_perceived_externally}</p>
        </div>
      )}

      {mbti && (
        <div className="flex items-center gap-3 mb-4 bg-indigo-50 rounded-lg p-3">
          <div className="text-2xl font-bold text-indigo-600">{mbti.type}</div>
          <div>
            <p className="text-xs font-semibold text-indigo-700">{t.personality.mbti}</p>
            <p className="text-xs text-indigo-400">{t.personality.mbtiConfidence}: {mbti.confidence}%</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            ✅ {t.personality.strengths}
          </p>
          <ul className="space-y-1">
            {strengths.map((s, i) => (
              <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                <span className="text-green-500 mt-0.5">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            ⚠️ {t.personality.challenges}
          </p>
          <ul className="space-y-1">
            {challenges.map((c, i) => (
              <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                <span className="text-amber-500 mt-0.5">•</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
