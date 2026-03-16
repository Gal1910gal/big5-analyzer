"use client";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useLanguage } from "@/hooks/useLanguage";
import { clsx } from "clsx";
import Image from "next/image";

interface ImageDropzoneProps {
  onFile: (file: File) => void;
  file: File | null;
  previewUrl: string | null;
}

export function ImageDropzone({ onFile, file, previewUrl }: ImageDropzoneProps) {
  const { t } = useLanguage();

  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted[0]) onFile(accepted[0]);
    },
    [onFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [], "image/png": [], "image/webp": [] },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  });

  if (previewUrl && file) {
    return (
      <div className="relative w-full">
        <div className="relative w-full h-64 rounded-xl overflow-hidden border-2 border-dashed border-gray-200">
          <Image src={previewUrl} alt="preview" fill className="object-contain" />
        </div>
        <button
          onClick={() => onFile(file)}
          {...getRootProps()}
          className="mt-2 text-sm text-gray-400 hover:text-gray-600 underline w-full text-center"
        >
          <input {...getInputProps()} />
          {t.upload.dropzoneSubtitle}
        </button>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={clsx(
        "w-full h-56 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors",
        isDragActive
          ? "border-teal-400 bg-teal-50"
          : "border-gray-300 bg-gray-50 hover:border-teal-400 hover:bg-teal-50/50"
      )}
    >
      <input {...getInputProps()} />
      <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <p className="text-gray-600 font-medium">{t.upload.dropzoneTitle}</p>
      <p className="text-gray-400 text-sm mt-1">{t.upload.dropzoneSubtitle}</p>
      <p className="text-gray-300 text-xs mt-1">{t.upload.dropzoneFormats}</p>
    </div>
  );
}
