"use client";
import { useState, useCallback } from "react";
import type { AnalysisResponse } from "@/types/analysis";

type Status = "idle" | "loading" | "success" | "error";

export function useAnalysis(lang: "he" | "en") {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(
    async (formData: FormData) => {
      setStatus("loading");
      setError(null);
      setData(null);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "x-lang": lang },
          body: formData,
        });

        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Analysis failed");

        setData(json as AnalysisResponse);
        setStatus("success");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        setStatus("error");
      }
    },
    [lang]
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, analyze, reset };
}
