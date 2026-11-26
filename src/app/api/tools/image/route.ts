import { NextResponse } from "next/server";
import sharp from "sharp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("image");
  const width = Number(form.get("width") ?? 1200);
  const format = String(form.get("format") ?? "webp");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload an image." }, { status: 400 });
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return NextResponse.json({ error: "Use JPG, PNG or WebP." }, { status: 400 });
  }
  if (file.size > 12 * 1024 * 1024) {
    return NextResponse.json({ error: "Image must be 12 MB or smaller." }, { status: 413 });
  }
  if (!Number.isFinite(width) || width < 64 || width > 6000) {
    return NextResponse.json({ error: "Width must be between 64 and 6000 pixels." }, { status: 400 });
  }

  try {
    let pipeline = sharp(Buffer.from(await file.arrayBuffer())).resize({ width, withoutEnlargement: true });
    if (format === "jpeg") pipeline = pipeline.jpeg({ quality: 82 });
    else if (format === "png") pipeline = pipeline.png({ compressionLevel: 8 });
    else pipeline = pipeline.webp({ quality: 82 });
    const output = await pipeline.toBuffer();
    const type = format === "jpeg" ? "image/jpeg" : format === "png" ? "image/png" : "image/webp";
    return new NextResponse(output, {
      status: 200,
      headers: {
        "Content-Type": type,
        "Content-Disposition": `attachment; filename="bondtech-resized.${format === "jpeg" ? "jpg" : format}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "The image could not be processed." }, { status: 422 });
  }
}
