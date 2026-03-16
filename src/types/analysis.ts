export type InputType = "image" | "text" | "combined";
export type ConfidenceLevel = "Low" | "Medium" | "High";
export type Valence = "positive" | "neutral" | "negative";

export interface TraitScore {
  score: number;
  confidence: number;
  indicators: string[];
  description: string;
}

export interface Big5 {
  openness: TraitScore;
  conscientiousness: TraitScore;
  extraversion: TraitScore;
  agreeableness: TraitScore;
  neuroticism: TraitScore;
}

export interface ImageEvidenceBase {
  face_count: number;
  gaze: "direct" | "averted" | "downward" | "unknown";
  smile: "none" | "slight" | "broad";
  glasses: boolean;
  background: "clean" | "busy" | "natural" | "office" | "unknown";
  image_type: "professional_headshot" | "selfie" | "group" | "casual" | "artistic";
  composition: "symmetric" | "asymmetric" | "centered" | "off-center";
  color_richness: "monochromatic" | "low" | "medium" | "high";
  image_quality: "high" | "medium" | "low";
  filters_detected: boolean;
  text_in_image: boolean;
  lighting: "natural" | "studio" | "harsh" | "low" | "unknown";
}

export interface TextEvidenceBase {
  word_count: number;
  avg_sentence_length: number;
  vocabulary_richness: number;
  emotional_word_ratio: number;
  planning_words: string[];
  anxiety_words: string[];
  social_words: string[];
  uses_emojis: boolean;
  formality_level: number;
  language_detected: string;
  text_length_note: string | null;
}

export interface EmotionalState {
  primary_emotion: string;
  secondary_emotion: string | null;
  valence: Valence;
  intensity: number;
  expressiveness: number;
  joy_level: number;
  positivity_score: number;
}

export interface AestheticMetrics {
  professionalism: number;
  accessibility: number;
  authority: number;
  authenticity: number;
  aesthetic_quality: number;
  contrast: number;
  sharpness: number;
  color_harmony: number;
  simplicity: number;
  composition_score: number;
}

export interface SocialPresence {
  orientation: "solo" | "group";
  formality: "formal" | "semi-formal" | "casual";
  proximity: "close-up" | "mid-shot" | "wide";
  openness_vibe: "inviting" | "neutral" | "closed";
}

export interface CommunicationProfile {
  style: "direct" | "emotional" | "formal" | "social" | "analytical" | "observational";
  pace: "fast" | "measured" | "slow";
  presence: "prominent" | "balanced" | "restrained";
  interpersonal_warmth: "high" | "medium" | "low";
  structure_level: "high" | "medium" | "low";
  how_perceived_externally: string;
}

export interface PersonaConsistency {
  score: number;
  label: "high" | "medium" | "low";
  visual_persona: string;
  written_persona: string;
  gap_description: string;
  gap_areas: string[];
}

export interface PersonalityProfile {
  strengths: string[];
  challenges: string[];
  typical_action_style: string;
  how_perceived: string;
}

export interface Recommendations {
  image_improvements?: string[];
  communication_tips?: string[];
  profile_messaging?: string[];
}

export interface AnalysisDisclaimer {
  limitations: string[];
  confidence_note: string;
  ethical_note: string;
}

export interface AnalysisResult {
  input_type: InputType;
  big5: Big5;
  overall_confidence: { level: ConfidenceLevel; percentage: number };
  features_extracted: number;
  evidence_base: ImageEvidenceBase | TextEvidenceBase;
  communication_profile: CommunicationProfile;
  personality_profile: PersonalityProfile;
  recommendations: Recommendations;
  disclaimer: AnalysisDisclaimer;
  emotional_state?: EmotionalState;
  aesthetic_metrics?: AestheticMetrics;
  social_presence?: SocialPresence;
  age_estimation?: { range: string; confidence: number };
  mbti_approximation?: { type: string; confidence: number };
  sentiment?: { overall: string; score: number };
  writing_style?: { formality: number; complexity: number; tone: string };
  persona_consistency?: PersonaConsistency;
}

export interface ColorSwatch {
  hex: string;
  rgb: [number, number, number];
  percentage: number;
}

export interface AnalysisMetadata {
  processing_time_ms: number;
  input_type: InputType;
  dominant_colors?: ColorSwatch[];
  face_count?: number;
  image_preview_url?: string;
}

export interface AnalysisResponse {
  result: AnalysisResult;
  metadata: AnalysisMetadata;
}
