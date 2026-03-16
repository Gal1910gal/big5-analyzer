"use client";
import { useLanguage } from "@/hooks/useLanguage";
import type { AnalysisDisclaimer } from "@/types/analysis";

interface DisclaimerFooterProps {
  disclaimer: AnalysisDisclaimer;
}

export function DisclaimerFooter({ disclaimer }: DisclaimerFooterProps) {
  const { t } = useLanguage();
  return (
    <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-500">
      <p className="font-semibold text-gray-600 mb-2">⚠️ {t.disclaimer.title}</p>
      <ul className="space-y-1 mb-2">
        {disclaimer.limitations.map((lim, i) => (
          <li key={i}>• {lim}</li>
        ))}
      </ul>
      <p className="text-gray-400">{disclaimer.ethical_note}</p>
    </div>
  );
}
