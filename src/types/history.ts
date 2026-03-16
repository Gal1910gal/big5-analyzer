import type { AnalysisResult, AnalysisMetadata } from "./analysis";

export interface HistoryEntry {
  id: string;
  timestamp: number;
  inputType: "image" | "text" | "combined";
  result: AnalysisResult;
  metadata: AnalysisMetadata;
  imagePreview?: string; // base64 thumbnail
  textSnippet?: string;  // first 80 chars of text input
}
