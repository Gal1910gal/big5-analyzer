"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { LanguageContext, useLanguageState } from "@/hooks/useLanguage";
import { useAnalysis } from "@/hooks/useAnalysis";
import { useHistory } from "@/hooks/useHistory";
import { Navbar } from "@/components/layout/Navbar";
import { UploadPage } from "@/components/upload/UploadPage";
import { ResultsPage } from "@/components/results/ResultsPage";
import { LoadingScreen } from "@/components/results/LoadingScreen";
import { HistoryPanel } from "@/components/history/HistoryPanel";
import type { HistoryEntry } from "@/types/history";
import type { AnalysisResponse } from "@/types/analysis";

export default function Home() {
  const langState = useLanguageState();
  const { status, data, analyze, reset } = useAnalysis(langState.lang);
  const { entries, addEntry, removeEntry, clearAll } = useHistory();
  const pendingMeta = useRef<{ imagePreview?: string; textSnippet?: string } | null>(null);
  const [viewingEntry, setViewingEntry] = useState<HistoryEntry | null>(null);

  // Auto-save to history when analysis completes
  useEffect(() => {
    if (status === "success" && data) {
      addEntry({
        inputType: data.result.input_type,
        result: data.result,
        metadata: data.metadata,
        imagePreview: pendingMeta.current?.imagePreview,
        textSnippet: pendingMeta.current?.textSnippet,
      });
      pendingMeta.current = null;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, data]);

  const handleAnalyze = useCallback(
    (formData: FormData, meta?: { imagePreview?: string; textSnippet?: string }) => {
      pendingMeta.current = meta ?? null;
      setViewingEntry(null);
      analyze(formData);
    },
    [analyze]
  );

  const handleReset = useCallback(() => {
    setViewingEntry(null);
    reset();
  }, [reset]);

  // Display data: either live result or selected history entry
  const displayData: AnalysisResponse | null = viewingEntry
    ? { result: viewingEntry.result, metadata: viewingEntry.metadata }
    : data;

  const showResults = viewingEntry !== null || status === "success";

  return (
    <LanguageContext.Provider value={langState}>
      <div className="min-h-screen" dir={langState.dir}>
        <Navbar />
        {status === "idle" || status === "error" ? (
          !viewingEntry ? (
            <UploadPage onAnalyze={handleAnalyze} loading={false} />
          ) : null
        ) : status === "loading" ? (
          <LoadingScreen />
        ) : null}
        {showResults && displayData ? (
          <ResultsPage data={displayData} onReset={handleReset} />
        ) : null}
        {status === "error" && !viewingEntry && (
          <div className="fixed bottom-4 start-4 bg-red-500 text-white px-4 py-2 rounded-xl text-sm">
            ❌ Analysis failed. Please try again.
          </div>
        )}
        <HistoryPanel
          entries={entries}
          onSelect={setViewingEntry}
          onRemove={removeEntry}
          onClearAll={clearAll}
          lang={langState.lang}
        />
      </div>
    </LanguageContext.Provider>
  );
}
