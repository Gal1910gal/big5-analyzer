"use client";
import { useState, useCallback } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { ImageDropzone } from "./ImageDropzone";
import { clsx } from "clsx";

type Mode = "image" | "text" | "combined";

interface AnalyzeMeta {
  imagePreview?: string;
  textSnippet?: string;
}

interface UploadPageProps {
  onAnalyze: (formData: FormData, meta?: AnalyzeMeta) => void;
  loading: boolean;
}

export function UploadPage({ onAnalyze, loading }: UploadPageProps) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<Mode>("image");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [textError, setTextError] = useState("");

  const handleFile = useCallback((file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreviewUrl(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleSubmit = () => {
    setTextError("");

    if (mode === "text") {
      if (text.trim().length < 20) {
        setTextError(t.upload.minTextLength);
        return;
      }
    }

    if (mode === "image" && !imageFile) return;
    if (mode === "combined" && !imageFile) return;

    const fd = new FormData();
    fd.append("mode", mode);
    if (imageFile) fd.append("image", imageFile);
    if (mode === "text" || mode === "combined") fd.append("text", text);
    onAnalyze(fd, {
      imagePreview: previewUrl ?? undefined,
      textSnippet: text.trim() ? text.trim().slice(0, 80) : undefined,
    });
  };

  const tabs: { key: Mode; label: string }[] = [
    { key: "image", label: t.upload.imageTab },
    { key: "text", label: t.upload.textTab },
    { key: "combined", label: t.upload.combinedTab },
  ];

  const canSubmit =
    (mode === "image" && imageFile) ||
    (mode === "text" && text.trim().length >= 20) ||
    (mode === "combined" && imageFile);

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">{t.upload.title}</h1>

        {/* Tabs */}
        <div className="flex bg-white rounded-xl border border-gray-200 p-1 mb-5 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setMode(tab.key)}
              className={clsx(
                "flex-1 py-2 rounded-lg text-sm font-medium transition-colors",
                mode === tab.key
                  ? "bg-[#1a2332] text-white"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
          {(mode === "image" || mode === "combined") && (
            <div>
              {mode === "combined" && (
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  {t.upload.combinedImageLabel}
                </label>
              )}
              <ImageDropzone onFile={handleFile} file={imageFile} previewUrl={previewUrl} />
            </div>
          )}

          {(mode === "text" || mode === "combined") && (
            <div>
              {mode === "combined" && (
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  {t.upload.combinedTextLabel}
                </label>
              )}
              <textarea
                value={text}
                onChange={(e) => { setText(e.target.value); setTextError(""); }}
                placeholder={t.upload.textPlaceholder}
                rows={mode === "combined" ? 4 : 8}
                className="w-full rounded-xl border border-gray-200 p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
              />
              {textError && <p className="text-red-500 text-xs mt-1">{textError}</p>}
              <p className="text-gray-300 text-xs mt-1">{text.length} chars</p>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            className={clsx(
              "w-full py-3 rounded-xl font-semibold text-white transition-colors",
              canSubmit && !loading
                ? "bg-teal-500 hover:bg-teal-600"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            )}
          >
            {loading ? t.upload.analyzing : t.upload.analyzeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
