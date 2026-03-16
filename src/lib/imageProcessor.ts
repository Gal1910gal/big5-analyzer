import sharp from "sharp";

export async function processImage(buffer: Buffer, mimeType: string) {
  const resized = await sharp(buffer)
    .resize(1024, 1024, { fit: "inside", withoutEnlargement: true })
    .toBuffer();

  const base64 = resized.toString("base64");
  const mediaType = mimeType as "image/jpeg" | "image/png" | "image/webp";

  const preview = await sharp(buffer)
    .resize(600, 600, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80 })
    .toBuffer();

  const previewUrl = `data:image/jpeg;base64,${preview.toString("base64")}`;

  return { base64, mediaType, previewUrl };
}
