import sharp from "sharp";
import type { ColorSwatch } from "@/types/analysis";

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}

function distance(a: number[], b: number[]): number {
  return Math.sqrt(a.reduce((sum, v, i) => sum + Math.pow(v - b[i], 2), 0));
}

export async function extractDominantColors(buffer: Buffer, k = 3): Promise<ColorSwatch[]> {
  const { data, info } = await sharp(buffer)
    .resize(100, 100, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels: number[][] = [];
  const step = info.channels;
  for (let i = 0; i < data.length; i += step * 5) {
    pixels.push([data[i], data[i + 1], data[i + 2]]);
  }

  // Init centroids from evenly spaced pixels
  const centroids = Array.from({ length: k }, (_, i) =>
    [...pixels[Math.floor((i * pixels.length) / k)]]
  );

  let assignments = new Array(pixels.length).fill(0);

  for (let iter = 0; iter < 20; iter++) {
    // Assign
    assignments = pixels.map((p) => {
      let minDist = Infinity;
      let nearest = 0;
      centroids.forEach((c, i) => {
        const d = distance(p, c);
        if (d < minDist) { minDist = d; nearest = i; }
      });
      return nearest;
    });

    // Update
    for (let c = 0; c < k; c++) {
      const cluster = pixels.filter((_, i) => assignments[i] === c);
      if (cluster.length === 0) continue;
      centroids[c] = [0, 1, 2].map((ch) =>
        cluster.reduce((sum, p) => sum + p[ch], 0) / cluster.length
      );
    }
  }

  const counts = new Array(k).fill(0);
  assignments.forEach((a) => counts[a]++);
  const total = pixels.length;

  return centroids
    .map((c, i) => ({
      hex: rgbToHex(c[0], c[1], c[2]),
      rgb: [Math.round(c[0]), Math.round(c[1]), Math.round(c[2])] as [number, number, number],
      percentage: Math.round((counts[i] / total) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 3);
}
