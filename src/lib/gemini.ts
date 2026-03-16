import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  IMAGE_SYSTEM_PROMPT,
  TEXT_SYSTEM_PROMPT,
  COMBINED_SYSTEM_PROMPT,
  buildImagePrompt,
  buildTextPrompt,
  buildCombinedPrompt,
} from "./promptBuilder";
import { parseAnalysisResponse } from "./responseParser";
import type { AnalysisResult } from "@/types/analysis";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const MODEL = "gemini-2.5-flash";

export async function analyzeImage(
  base64: string,
  mediaType: "image/jpeg" | "image/png" | "image/webp",
  lang: "he" | "en" = "he"
): Promise<AnalysisResult> {
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: IMAGE_SYSTEM_PROMPT,
  });

  const result = await model.generateContent([
    { inlineData: { mimeType: mediaType, data: base64 } },
    { text: buildImagePrompt(lang) },
  ]);

  const raw = result.response.text();
  return parseAnalysisResponse(raw);
}

export async function analyzeText(
  text: string,
  lang: "he" | "en" = "he"
): Promise<AnalysisResult> {
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: TEXT_SYSTEM_PROMPT,
  });

  const result = await model.generateContent(buildTextPrompt(text, lang));
  const raw = result.response.text();
  return parseAnalysisResponse(raw);
}

export async function analyzeCombined(
  base64: string,
  mediaType: "image/jpeg" | "image/png" | "image/webp",
  text: string,
  lang: "he" | "en" = "he"
): Promise<AnalysisResult> {
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: COMBINED_SYSTEM_PROMPT,
  });

  const result = await model.generateContent([
    { inlineData: { mimeType: mediaType, data: base64 } },
    { text: buildCombinedPrompt(text, lang) },
  ]);

  const raw = result.response.text();
  return parseAnalysisResponse(raw);
}
