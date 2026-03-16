import type { ColorSwatch } from "@/types/analysis";
import { useLanguage } from "@/hooks/useLanguage";

interface ColorSwatchesProps {
  colors: ColorSwatch[];
}

export function ColorSwatches({ colors }: ColorSwatchesProps) {
  const { t } = useLanguage();
  return (
    <div>
      <p className="text-xs text-gray-400 mb-2 text-end">{t.results.dominantColors}</p>
      <div className="flex gap-2 justify-end">
        {colors.map((c, i) => (
          <div
            key={i}
            className="w-10 h-10 rounded-lg shadow-sm border border-white/50 cursor-default"
            style={{ backgroundColor: c.hex }}
            title={`${c.hex} (${c.percentage}%)`}
          />
        ))}
      </div>
    </div>
  );
}
