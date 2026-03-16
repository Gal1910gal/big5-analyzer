import { z } from "zod";
import type { AnalysisResult } from "@/types/analysis";

const traitScoreSchema = z.object({
  score: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  indicators: z.array(z.string()),
  description: z.string(),
});

const analysisSchema = z.object({
  input_type: z.enum(["image", "text", "combined"]),
  big5: z.object({
    openness: traitScoreSchema,
    conscientiousness: traitScoreSchema,
    extraversion: traitScoreSchema,
    agreeableness: traitScoreSchema,
    neuroticism: traitScoreSchema,
  }),
  overall_confidence: z.object({
    level: z.enum(["Low", "Medium", "High"]),
    percentage: z.number(),
  }),
  features_extracted: z.number(),
  evidence_base: z.record(z.string(), z.unknown()),
  communication_profile: z.object({
    style: z.string(),
    pace: z.string(),
    presence: z.string(),
    interpersonal_warmth: z.string(),
    structure_level: z.string(),
    how_perceived_externally: z.string(),
  }),
  personality_profile: z.object({
    strengths: z.array(z.string()),
    challenges: z.array(z.string()),
    typical_action_style: z.string(),
    how_perceived: z.string(),
  }),
  recommendations: z.object({
    image_improvements: z.array(z.string()).optional(),
    communication_tips: z.array(z.string()).optional(),
    profile_messaging: z.array(z.string()).optional(),
  }),
  disclaimer: z.object({
    limitations: z.array(z.string()),
    confidence_note: z.string(),
    ethical_note: z.string(),
  }),
  emotional_state: z.object({
    primary_emotion: z.string(),
    secondary_emotion: z.string().nullable(),
    valence: z.string(),
    intensity: z.number(),
    expressiveness: z.number(),
    joy_level: z.number(),
    positivity_score: z.number(),
  }).optional(),
  aesthetic_metrics: z.record(z.string(), z.number()).optional(),
  social_presence: z.object({
    orientation: z.string(),
    formality: z.string(),
    proximity: z.string(),
    openness_vibe: z.string(),
  }).optional(),
  age_estimation: z.object({
    range: z.string(),
    confidence: z.number(),
  }).optional(),
  mbti_approximation: z.object({
    type: z.string(),
    confidence: z.number(),
  }).optional(),
  sentiment: z.object({
    overall: z.string(),
    score: z.number(),
  }).optional(),
  writing_style: z.object({
    formality: z.number(),
    complexity: z.number(),
    tone: z.string(),
  }).optional(),
  persona_consistency: z.object({
    score: z.number(),
    label: z.string(),
    visual_persona: z.string(),
    written_persona: z.string(),
    gap_description: z.string(),
    gap_areas: z.array(z.string()),
  }).optional(),
});

function extractJSON(raw: string): string {
  // Strip markdown code fences
  const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) return fenceMatch[1].trim();

  // Find first { to last }
  const firstBrace = raw.indexOf("{");
  const lastBrace = raw.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1) {
    return raw.slice(firstBrace, lastBrace + 1);
  }
  return raw.trim();
}

export function parseAnalysisResponse(raw: string): AnalysisResult {
  const jsonStr = extractJSON(raw);
  const parsed = JSON.parse(jsonStr);
  const validated = analysisSchema.parse(parsed);
  return validated as unknown as AnalysisResult;
}
