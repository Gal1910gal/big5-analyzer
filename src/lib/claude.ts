import Anthropic from "@anthropic-ai/sdk";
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

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function analyzeImage(
  base64: string,
  mediaType: "image/jpeg" | "image/png" | "image/webp",
  lang: "he" | "en" = "he"
): Promise<AnalysisResult> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 3000,
    system: IMAGE_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mediaType, data: base64 },
          },
          { type: "text", text: buildImagePrompt(lang) },
        ],
      },
    ],
  });

  const raw = response.content[0].type === "text" ? response.content[0].text : "";
  return parseAnalysisResponse(raw);
}

export async function analyzeText(
  text: string,
  lang: "he" | "en" = "he"
): Promise<AnalysisResult> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 3000,
    system: TEXT_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: buildTextPrompt(text, lang),
      },
    ],
  });

  const raw = response.content[0].type === "text" ? response.content[0].text : "";
  return parseAnalysisResponse(raw);
}

export async function analyzeCombined(
  base64: string,
  mediaType: "image/jpeg" | "image/png" | "image/webp",
  text: string,
  lang: "he" | "en" = "he"
): Promise<AnalysisResult> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4000,
    system: COMBINED_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mediaType, data: base64 },
          },
          { type: "text", text: buildCombinedPrompt(text, lang) },
        ],
      },
    ],
  });

  const raw = response.content[0].type === "text" ? response.content[0].text : "";
  return parseAnalysisResponse(raw);
}
