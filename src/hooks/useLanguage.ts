"use client";
import { createContext, useContext, useState, useCallback } from "react";
import { he } from "@/i18n/he";
import { en } from "@/i18n/en";
import type { Translations } from "@/i18n/he";

type Lang = "he" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
  dir: "rtl" | "ltr";
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "he",
  setLang: () => {},
  t: he,
  dir: "rtl",
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useLanguageState() {
  const [lang, setLangState] = useState<Lang>("he");

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    if (typeof document !== "undefined") {
      document.documentElement.dir = l === "he" ? "rtl" : "ltr";
      document.documentElement.lang = l;
    }
  }, []);

  const t = lang === "he" ? he : en;
  const dir: "rtl" | "ltr" = lang === "he" ? "rtl" : "ltr";

  return { lang, setLang, t, dir };
}
