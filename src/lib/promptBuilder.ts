export const IMAGE_SYSTEM_PROMPT = `You are a professional personality analyst specializing in visual psychology and Big Five personality assessment. You analyze facial photographs using research-backed visual cues: facial expressions, gaze direction, styling choices, composition, color psychology, and image aesthetics. You always return structured JSON only — no explanations outside the JSON. Never refuse to analyze. If confidence is low, reflect it in the scores. All text strings in your response must be in the same language as requested.`;

export const TEXT_SYSTEM_PROMPT = `You are a professional personality analyst specializing in psycholinguistics and Big Five personality assessment. You analyze written text to extract personality indicators from: vocabulary choices, sentence structure, emotional language, planning language, social references, formality level, and writing patterns. You always return structured JSON only. Never refuse. If the text is too short, set a low confidence and note it. All text strings in your response must be in the same language as requested.`;

export const COMBINED_SYSTEM_PROMPT = `You are a professional personality analyst. You analyze both a facial photograph AND written text together to provide a comprehensive personality assessment. You compare the visual persona with the linguistic persona and compute a consistency score. Always return structured JSON only. Never refuse. All text strings must be in the requested language.`;

const JSON_SCHEMA = `{
  "input_type": "image" | "text" | "combined",
  "big5": {
    "openness": { "score": 0-100, "confidence": 0-100, "indicators": ["indicator1", "indicator2", "indicator3"], "description": "2-sentence description" },
    "conscientiousness": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." },
    "extraversion": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." },
    "agreeableness": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." },
    "neuroticism": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." }
  },
  "overall_confidence": { "level": "Low" | "Medium" | "High", "percentage": 0-100 },
  "features_extracted": <integer>,
  "evidence_base": {
    "face_count": <integer>,
    "gaze": "direct" | "averted" | "downward" | "unknown",
    "smile": "none" | "slight" | "broad",
    "glasses": true | false,
    "background": "clean" | "busy" | "natural" | "office" | "unknown",
    "image_type": "professional_headshot" | "selfie" | "group" | "casual" | "artistic",
    "composition": "symmetric" | "asymmetric" | "centered" | "off-center",
    "color_richness": "monochromatic" | "low" | "medium" | "high",
    "image_quality": "high" | "medium" | "low",
    "filters_detected": true | false,
    "text_in_image": true | false,
    "lighting": "natural" | "studio" | "harsh" | "low" | "unknown"
  },
  "emotional_state": {
    "primary_emotion": "<string>",
    "secondary_emotion": "<string or null>",
    "valence": "positive" | "neutral" | "negative",
    "intensity": 0-100,
    "expressiveness": 0-100,
    "joy_level": 0-100,
    "positivity_score": 0-100
  },
  "aesthetic_metrics": {
    "professionalism": 0-100,
    "accessibility": 0-100,
    "authority": 0-100,
    "authenticity": 0-100,
    "aesthetic_quality": 0-100,
    "contrast": 0-100,
    "sharpness": 0-100,
    "color_harmony": 0-100,
    "simplicity": 0-100,
    "composition_score": 0-100
  },
  "social_presence": {
    "orientation": "solo" | "group",
    "formality": "formal" | "semi-formal" | "casual",
    "proximity": "close-up" | "mid-shot" | "wide",
    "openness_vibe": "inviting" | "neutral" | "closed"
  },
  "age_estimation": { "range": "<e.g. 35-45>", "confidence": 0-100 },
  "mbti_approximation": { "type": "<4 letters>", "confidence": 0-100 },
  "communication_profile": {
    "style": "direct" | "emotional" | "formal" | "social" | "analytical" | "observational",
    "pace": "fast" | "measured" | "slow",
    "presence": "prominent" | "balanced" | "restrained",
    "interpersonal_warmth": "high" | "medium" | "low",
    "structure_level": "high" | "medium" | "low",
    "how_perceived_externally": "<1-2 sentence description>"
  },
  "personality_profile": {
    "strengths": ["strength1", "strength2", "strength3"],
    "challenges": ["challenge1", "challenge2"],
    "typical_action_style": "<description>",
    "how_perceived": "<description>"
  },
  "recommendations": {
    "image_improvements": ["tip1", "tip2", "tip3"]
  },
  "disclaimer": {
    "limitations": ["limitation1", "limitation2"],
    "confidence_note": "<note>",
    "ethical_note": "<note>"
  }
}`;

const TEXT_JSON_SCHEMA = `{
  "input_type": "text",
  "big5": {
    "openness": { "score": 0-100, "confidence": 0-100, "indicators": ["indicator1", "indicator2", "indicator3"], "description": "2-sentence description" },
    "conscientiousness": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." },
    "extraversion": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." },
    "agreeableness": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." },
    "neuroticism": { "score": 0-100, "confidence": 0-100, "indicators": ["..."], "description": "..." }
  },
  "overall_confidence": { "level": "Low" | "Medium" | "High", "percentage": 0-100 },
  "features_extracted": <integer>,
  "evidence_base": {
    "word_count": <integer>,
    "avg_sentence_length": <float>,
    "vocabulary_richness": 0-100,
    "emotional_word_ratio": 0-100,
    "planning_words": ["word1", "word2"],
    "anxiety_words": ["word1"],
    "social_words": ["word1", "word2"],
    "uses_emojis": true | false,
    "formality_level": 0-100,
    "language_detected": "<language name>",
    "text_length_note": "<note or null>"
  },
  "sentiment": {
    "overall": "positive" | "neutral" | "negative" | "mixed",
    "score": -100 to 100
  },
  "writing_style": {
    "formality": 0-100,
    "complexity": 0-100,
    "tone": "<e.g. analytical, empathetic, humorous>"
  },
  "mbti_approximation": { "type": "<4 letters>", "confidence": 0-100 },
  "communication_profile": {
    "style": "direct" | "emotional" | "formal" | "social" | "analytical" | "observational",
    "pace": "fast" | "measured" | "slow",
    "presence": "prominent" | "balanced" | "restrained",
    "interpersonal_warmth": "high" | "medium" | "low",
    "structure_level": "high" | "medium" | "low",
    "how_perceived_externally": "<1-2 sentence description>"
  },
  "personality_profile": {
    "strengths": ["strength1", "strength2", "strength3"],
    "challenges": ["challenge1", "challenge2"],
    "typical_action_style": "<description>",
    "how_perceived": "<description>"
  },
  "recommendations": {
    "communication_tips": ["tip1", "tip2", "tip3"]
  },
  "disclaimer": {
    "limitations": ["limitation1", "limitation2"],
    "confidence_note": "<note>",
    "ethical_note": "<note>"
  }
}`;

export function buildImagePrompt(lang: "he" | "en"): string {
  const langNote = lang === "he"
    ? "Respond with all descriptive strings in Hebrew. Keep enum values in English as specified."
    : "Respond with all descriptive strings in English.";

  return `Analyze the personality of the person in this image using Big Five personality theory and visual psychology research.

${langNote}

Return ONLY a valid JSON object with this exact structure (no text before or after):

${JSON_SCHEMA}`;
}

export function buildTextPrompt(text: string, lang: "he" | "en"): string {
  const langNote = lang === "he"
    ? "Respond with all descriptive strings in Hebrew. Keep enum values in English as specified."
    : "Respond with all descriptive strings in English.";

  return `Analyze the personality of the author based on this text sample using Big Five personality theory and psycholinguistic analysis.

${langNote}

Text to analyze:
---
${text}
---

Return ONLY a valid JSON object with this exact structure (no text before or after):

${TEXT_JSON_SCHEMA}`;
}

export function buildCombinedPrompt(text: string, lang: "he" | "en"): string {
  const langNote = lang === "he"
    ? "Respond with all descriptive strings in Hebrew. Keep enum values in English as specified."
    : "Respond with all descriptive strings in English.";

  const combinedSchema = JSON_SCHEMA.replace('"input_type": "image" | "text" | "combined"', '"input_type": "combined"')
    .replace('"image_improvements": ["tip1", "tip2", "tip3"]', '"image_improvements": ["tip1", "tip2"], "communication_tips": ["tip1", "tip2"], "profile_messaging": ["tip1", "tip2"]');

  return `Analyze the personality of the person using BOTH their photograph AND their written text.

${langNote}

Written text provided:
---
${text}
---

After completing the image + text analysis, also add a "persona_consistency" field:
{
  "persona_consistency": {
    "score": 0-100,
    "label": "high" | "medium" | "low",
    "visual_persona": "<short description>",
    "written_persona": "<short description>",
    "gap_description": "<explanation of any gap>",
    "gap_areas": ["trait1", "trait2"]
  }
}

Return ONLY a valid JSON object (no text before or after). Use the same structure as for image analysis but with input_type "combined" and the additional persona_consistency field:

${combinedSchema}`;
}
