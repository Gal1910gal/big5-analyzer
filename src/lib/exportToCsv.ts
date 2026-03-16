import type { HistoryEntry } from "@/types/history";

function esc(val: unknown): string {
  const s = val == null ? "" : String(val);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportToCsv(entries: HistoryEntry[]) {
  const headers = [
    "תאריך",
    "סוג קלט",
    "פתיחות (O)",
    "מצפוניות (C)",
    "מוחצנות (E)",
    "נעימות (A)",
    "נוירוטיות (N)",
    "ביטחון O%",
    "ביטחון C%",
    "ביטחון E%",
    "ביטחון A%",
    "ביטחון N%",
    "ביטחון כולל",
    "רמת ביטחון",
    "MBTI",
    "סגנון תקשורת",
    "קצב",
    "נוכחות",
    "חום בין-אישי",
    "תחושה רגשית",
    "זמן עיבוד (ms)",
    "תצוגה מקדימה",
  ];

  const rows = entries.map(e => {
    const b5 = e.result.big5;
    const cp = e.result.communication_profile;
    const date = new Date(e.timestamp).toLocaleString("he-IL");
    return [
      date,
      e.inputType,
      b5.openness.score,
      b5.conscientiousness.score,
      b5.extraversion.score,
      b5.agreeableness.score,
      b5.neuroticism.score,
      b5.openness.confidence,
      b5.conscientiousness.confidence,
      b5.extraversion.confidence,
      b5.agreeableness.confidence,
      b5.neuroticism.confidence,
      e.result.overall_confidence.percentage,
      e.result.overall_confidence.level,
      e.result.mbti_approximation?.type ?? "",
      cp.style,
      cp.pace,
      cp.presence,
      cp.interpersonal_warmth,
      e.result.emotional_state?.primary_emotion ?? "",
      e.metadata.processing_time_ms,
      e.textSnippet ?? (e.imagePreview ? "[תמונה]" : ""),
    ].map(esc).join(",");
  });

  const bom = "\uFEFF"; // UTF-8 BOM for Hebrew in Excel
  const csv = bom + [headers.map(esc).join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `big5_analyses_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
