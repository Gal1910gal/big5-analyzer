"use client";
import { useState } from "react";
import { Clock, Download, Trash2, X, ChevronRight } from "lucide-react";
import type { HistoryEntry } from "@/types/history";
import { exportToCsv } from "@/lib/exportToCsv";

interface Props {
  entries: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  lang: "he" | "en";
}

const TRAIT_COLORS: Record<string, string> = {
  openness: "#8b5cf6",
  conscientiousness: "#3b82f6",
  extraversion: "#f97316",
  agreeableness: "#22c55e",
  neuroticism: "#ef4444",
};

function MiniRadar({ scores }: { scores: Record<string, number> }) {
  const traits = ["openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism"];
  const cx = 30, cy = 30, r = 22;
  const points = traits.map((_, i) => {
    const angle = (i * 2 * Math.PI) / traits.length - Math.PI / 2;
    const val = (scores[traits[i]] ?? 50) / 100;
    return [cx + r * val * Math.cos(angle), cy + r * val * Math.sin(angle)];
  });
  const polygon = points.map(p => p.join(",")).join(" ");
  const gridPoints = traits.map((_, i) => {
    const angle = (i * 2 * Math.PI) / traits.length - Math.PI / 2;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  });
  const gridPolygon = gridPoints.map(p => p.join(",")).join(" ");

  return (
    <svg width="60" height="60" viewBox="0 0 60 60">
      <polygon points={gridPolygon} fill="none" stroke="#374151" strokeWidth="0.5" />
      <polygon points={polygon} fill="#8b5cf650" stroke="#8b5cf6" strokeWidth="1.5" />
    </svg>
  );
}

export function HistoryPanel({ entries, onSelect, onRemove, onClearAll, lang }: Props) {
  const [open, setOpen] = useState(false);
  const isHe = lang === "he";

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-20 end-4 z-40 flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white text-sm px-3 py-2 rounded-lg shadow-lg transition-colors"
      >
        <Clock size={15} />
        <span>{isHe ? "היסטוריה" : "History"}</span>
        {entries.length > 0 && (
          <span className="bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {entries.length}
          </span>
        )}
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50" onClick={() => setOpen(false)} />
          <div className="w-80 bg-gray-900 border-s border-gray-700 flex flex-col h-full shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h2 className="text-white font-semibold">
                {isHe ? "ניתוחים שמורים" : "Saved Analyses"}
              </h2>
              <div className="flex items-center gap-2">
                {entries.length > 0 && (
                  <button
                    onClick={() => exportToCsv(entries)}
                    title={isHe ? "ייצוא לאקסל" : "Export to Excel"}
                    className="text-green-400 hover:text-green-300 p-1"
                  >
                    <Download size={16} />
                  </button>
                )}
                {entries.length > 0 && (
                  <button
                    onClick={() => { if (confirm(isHe ? "למחוק את כל ההיסטוריה?" : "Clear all history?")) onClearAll(); }}
                    title={isHe ? "מחק הכל" : "Clear all"}
                    className="text-red-400 hover:text-red-300 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white p-1">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
              {entries.length === 0 ? (
                <div className="text-gray-500 text-sm text-center mt-12 px-4">
                  {isHe ? "אין ניתוחים שמורים עדיין" : "No saved analyses yet"}
                </div>
              ) : (
                entries.map(entry => {
                  const b5 = entry.result.big5;
                  const scores = {
                    openness: b5.openness.score,
                    conscientiousness: b5.conscientiousness.score,
                    extraversion: b5.extraversion.score,
                    agreeableness: b5.agreeableness.score,
                    neuroticism: b5.neuroticism.score,
                  };
                  const date = new Date(entry.timestamp).toLocaleString(isHe ? "he-IL" : "en-US", {
                    day: "2-digit", month: "2-digit", year: "2-digit",
                    hour: "2-digit", minute: "2-digit",
                  });
                  const typeLabel = {
                    image: isHe ? "תמונה" : "Image",
                    text: isHe ? "טקסט" : "Text",
                    combined: isHe ? "משולב" : "Combined",
                  }[entry.inputType];

                  return (
                    <div
                      key={entry.id}
                      className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
                    >
                      <button
                        className="w-full p-3 flex items-center gap-3 text-start"
                        onClick={() => { onSelect(entry); setOpen(false); }}
                      >
                        {entry.imagePreview ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={entry.imagePreview} alt="" className="w-12 h-12 rounded object-cover flex-shrink-0" />
                        ) : (
                          <MiniRadar scores={scores} />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded">
                              {typeLabel}
                            </span>
                            <span className="text-xs text-gray-500">{date}</span>
                          </div>
                          {entry.textSnippet && (
                            <p className="text-xs text-gray-400 mt-1 truncate">{entry.textSnippet}</p>
                          )}
                          <div className="flex gap-1 mt-1">
                            {Object.entries(TRAIT_COLORS).map(([trait, color]) => (
                              <div
                                key={trait}
                                title={`${trait}: ${scores[trait as keyof typeof scores]}`}
                                style={{ backgroundColor: color, width: `${scores[trait as keyof typeof scores] / 100 * 28}px` }}
                                className="h-1 rounded-full"
                              />
                            ))}
                          </div>
                        </div>
                        <ChevronRight size={14} className="text-gray-600 flex-shrink-0 rtl:rotate-180" />
                      </button>
                      <div className="flex justify-end px-3 pb-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); onRemove(entry.id); }}
                          className="text-gray-600 hover:text-red-400 text-xs flex items-center gap-1"
                        >
                          <Trash2 size={11} />
                          {isHe ? "מחק" : "Delete"}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {entries.length > 0 && (
              <div className="p-3 border-t border-gray-700">
                <button
                  onClick={() => exportToCsv(entries)}
                  className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white text-sm py-2 rounded-lg transition-colors"
                >
                  <Download size={15} />
                  {isHe ? "ייצוא לאקסל (CSV)" : "Export to Excel (CSV)"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
