"use client";
import { useLanguage } from "@/hooks/useLanguage";
import { LeftPanel } from "./LeftPanel";
import { RightPanel } from "./RightPanel";
import { CommunicationProfile } from "./CommunicationProfile";
import { AestheticMetrics } from "./AestheticMetrics";
import { RecommendationsPanel } from "./RecommendationsPanel";
import { ConsistencyCard } from "./ConsistencyCard";
import { DisclaimerFooter } from "./DisclaimerFooter";
import type { AnalysisResponse } from "@/types/analysis";

interface ResultsPageProps {
  data: AnalysisResponse;
  onReset: () => void;
}

export function ResultsPage({ data, onReset }: ResultsPageProps) {
  const { t } = useLanguage();
  const { result, metadata } = data;

  return (
    <div className="min-h-[calc(100vh-56px)] bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onReset}
            className="px-4 py-2 border border-gray-300 rounded-xl text-sm text-gray-600 hover:bg-white transition-colors"
          >
            ← {t.results.resetBtnText}
          </button>
          <h1 className="text-xl font-bold text-gray-800">{t.results.title}</h1>
        </div>

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          <LeftPanel result={result} />
          <RightPanel result={result} metadata={metadata} />
        </div>

        {/* Bottom full-width section */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-5">
          <CommunicationProfile
            profile={result.communication_profile}
            strengths={result.personality_profile.strengths}
            challenges={result.personality_profile.challenges}
            howPerceived={result.personality_profile.how_perceived}
            mbti={result.mbti_approximation}
          />

          {result.aesthetic_metrics && (
            <AestheticMetrics metrics={result.aesthetic_metrics} />
          )}

          <RecommendationsPanel
            recommendations={result.recommendations}
            ageEstimation={result.age_estimation}
            socialPresence={result.social_presence}
          />
        </div>

        {/* Persona consistency (combined mode) */}
        {result.persona_consistency && (
          <div className="mb-5">
            <ConsistencyCard consistency={result.persona_consistency} />
          </div>
        )}

        {/* Disclaimer */}
        <DisclaimerFooter disclaimer={result.disclaimer} />
      </div>
    </div>
  );
}
