"use client";
import { useLanguage } from "@/hooks/useLanguage";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="bg-[#1a2332] text-white px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setLang("he")}
          className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
            lang === "he" ? "bg-white text-[#1a2332]" : "text-white/70 hover:text-white"
          }`}
        >
          HE
        </button>
        <button
          onClick={() => setLang("en")}
          className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
            lang === "en" ? "bg-white text-[#1a2332]" : "text-white/70 hover:text-white"
          }`}
        >
          EN
        </button>
      </div>

      <div className="text-end">
        <div className="font-bold text-lg">{t.nav.title}</div>
        <div className="text-xs text-white/60">{t.nav.subtitle}</div>
      </div>

      <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
        </svg>
      </div>
    </header>
  );
}
