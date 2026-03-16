"use client";
import { useEffect, useState } from "react";
import type { Big5 } from "@/types/analysis";
import { useLanguage } from "@/hooks/useLanguage";

interface RadarChartProps {
  big5: Big5;
}

const SIZE = 280;
const CENTER = SIZE / 2;
const MAX_R = 100;
const N = 5;
const ANGLES = Array.from({ length: N }, (_, i) => (i * (2 * Math.PI)) / N - Math.PI / 2);

function polarToXY(angle: number, r: number): [number, number] {
  return [CENTER + r * Math.cos(angle), CENTER + r * Math.sin(angle)];
}

function ringPath(r: number): string {
  return ANGLES.map((a, i) => {
    const [x, y] = polarToXY(a, r);
    return `${i === 0 ? "M" : "L"} ${x},${y}`;
  }).join(" ") + " Z";
}

export function RadarChart({ big5 }: RadarChartProps) {
  const { t } = useLanguage();
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  const traits = [
    { key: "openness" as const, label: t.traits.openness },
    { key: "conscientiousness" as const, label: t.traits.conscientiousness },
    { key: "extraversion" as const, label: t.traits.extraversion },
    { key: "agreeableness" as const, label: t.traits.agreeableness },
    { key: "neuroticism" as const, label: t.traits.neuroticism },
  ];

  const scores = traits.map((tr) => big5[tr.key].score);

  const dataPath = ANGLES.map((a, i) => {
    const r = (scores[i] / 100) * MAX_R;
    const [x, y] = polarToXY(a, r);
    return `${i === 0 ? "M" : "L"} ${x},${y}`;
  }).join(" ") + " Z";

  const rings = [25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center">
      <p className="text-sm font-semibold text-gray-600 mb-3">{t.traits.radarTitle}</p>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        {/* Grid rings */}
        {rings.map((r) => (
          <path
            key={r}
            d={ringPath((r / 100) * MAX_R)}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={1}
          />
        ))}

        {/* Axis lines */}
        {ANGLES.map((a, i) => {
          const [x, y] = polarToXY(a, MAX_R);
          return (
            <line
              key={i}
              x1={CENTER}
              y1={CENTER}
              x2={x}
              y2={y}
              stroke="#e5e7eb"
              strokeWidth={1}
            />
          );
        })}

        {/* Data polygon */}
        <path
          d={dataPath}
          fill="rgba(20,184,166,0.25)"
          stroke="#14b8a6"
          strokeWidth={2}
          style={{
            opacity: animated ? 1 : 0,
            transition: "opacity 0.6s ease",
          }}
        />

        {/* Data points */}
        {ANGLES.map((a, i) => {
          const r = (scores[i] / 100) * MAX_R;
          const [x, y] = polarToXY(a, r);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={4}
              fill="#14b8a6"
              style={{
                opacity: animated ? 1 : 0,
                transition: `opacity 0.6s ease ${i * 0.1}s`,
              }}
            />
          );
        })}

        {/* Labels */}
        {ANGLES.map((a, i) => {
          const [x, y] = polarToXY(a, MAX_R + 22);
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={11}
              fill="#6b7280"
              fontFamily="inherit"
            >
              {traits[i].label}
            </text>
          );
        })}

        {/* Score at center-ish per axis */}
        {ANGLES.map((a, i) => {
          const r = (scores[i] / 100) * MAX_R * 0.6;
          const [x, y] = polarToXY(a, r + 12);
          return (
            <text
              key={`score-${i}`}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={9}
              fill="#9ca3af"
            >
              {scores[i]}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
