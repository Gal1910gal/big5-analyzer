import { NextRequest, NextResponse } from "next/server";
import { processImage } from "@/lib/imageProcessor";
import { extractDominantColors } from "@/lib/colorExtractor";
import { analyzeImage, analyzeText, analyzeCombined } from "@/lib/gemini";
import type { AnalysisMetadata } from "@/types/analysis";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  const contentType = req.headers.get("content-type") ?? "";
  const lang = (req.headers.get("x-lang") ?? "he") as "he" | "en";

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("image") as File | null;
      const text = formData.get("text") as string | null;
      const mode = formData.get("mode") as "image" | "text" | "combined";

      if (mode === "text" || (mode !== "combined" && !file && text)) {
        // Text only
        const textContent = text?.trim() ?? "";
        if (textContent.length < 20) {
          return NextResponse.json({ error: "Text too short" }, { status: 400 });
        }
        const result = await analyzeText(textContent, lang);
        const metadata: AnalysisMetadata = {
          processing_time_ms: Date.now() - startTime,
          input_type: "text",
        };
        return NextResponse.json({ result, metadata });
      }

      if (!file) {
        return NextResponse.json({ error: "No image provided" }, { status: 400 });
      }

      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json({ error: "Unsupported file type. Use JPEG, PNG, or WebP." }, { status: 400 });
      }

      if (file.size > MAX_SIZE) {
        return NextResponse.json({ error: "File too large. Max 10MB." }, { status: 400 });
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const { base64, mediaType, previewUrl } = await processImage(buffer, file.type);
      const colors = await extractDominantColors(buffer);

      let result;
      if (mode === "combined" && text && text.trim().length >= 20) {
        result = await analyzeCombined(base64, mediaType, text.trim(), lang);
      } else {
        result = await analyzeImage(base64, mediaType, lang);
      }

      const faceCount = ((result.evidence_base as unknown) as Record<string, unknown>).face_count as number ?? 1;

      const metadata: AnalysisMetadata = {
        processing_time_ms: Date.now() - startTime,
        input_type: result.input_type,
        dominant_colors: colors,
        face_count: faceCount,
        image_preview_url: previewUrl,
      };

      return NextResponse.json({ result, metadata });
    }

    // JSON body (text only)
    const body = await req.json();
    const text = body.text?.trim() ?? "";
    if (text.length < 20) {
      return NextResponse.json({ error: "Text too short" }, { status: 400 });
    }

    const result = await analyzeText(text, lang);
    const metadata: AnalysisMetadata = {
      processing_time_ms: Date.now() - startTime,
      input_type: "text",
    };
    return NextResponse.json({ result, metadata });

  } catch (err) {
    console.error("Analysis error:", err);
    const message = err instanceof Error ? err.message : "Analysis failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
