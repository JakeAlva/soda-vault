import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { listProducts, saveProducts } from "@/lib/store";
import { ProductSchema } from "@/lib/validate";
import { UPLOAD_DIR } from "@/lib/paths";
import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

async function saveUpload(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  const safeName = `${Date.now()}-${(file.name || "upload").replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const full = path.join(UPLOAD_DIR, safeName);
  await fs.writeFile(full, bytes);
  return `/uploads/${safeName}`;
}

export async function POST(req: Request) {
  if (!requireAdmin()) return NextResponse.redirect(new URL("/admin/login", req.url));

  const form = await req.formData();
  const originalId = String(form.get("originalId") || "");

  const id = String(form.get("id") || "").trim();
  const title = String(form.get("title") || "").trim();
  const price = Number(form.get("price") || 0);
  const quantity = Number(form.get("quantity") || 0);
  const status = String(form.get("status") || "available");
  const type = String(form.get("type") || "");
  const brand = String(form.get("brand") || "").trim();
  const year = String(form.get("year") || "").trim();
  const notes = String(form.get("notes") || "").trim();

  const tagsRaw = String(form.get("tags") || "");
  const tags = tagsRaw.split(",").map(s => s.trim()).filter(Boolean);

  const imagesRaw = String(form.get("images") || "");
  const imagesFromText = imagesRaw.split("\n").map(s => s.trim()).filter(Boolean);

  const file = form.get("file");
  const uploaded = file && typeof file === "object" && "arrayBuffer" in file ? await saveUpload(file as File) : null;

  const images = [...(uploaded ? [uploaded] : []), ...imagesFromText];

  const now = new Date().toISOString();
  const products = await listProducts();

  const existingIndex = products.findIndex(p => p.id === (originalId || id));
  const base = existingIndex >= 0 ? products[existingIndex] : null;

  const candidate = {
    id,
    title,
    price,
    currency: "USD",
    status,
    quantity,
    brand: brand || undefined,
    type: (type || undefined) as any,
    year: year || undefined,
    notes: notes || undefined,
    tags: tags.length ? tags : undefined,
    images,
    createdAt: base?.createdAt || now,
    updatedAt: now,
  };

  const parsed = ProductSchema.safeParse(candidate);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  // Handle ID change
  if (existingIndex >= 0) {
    products.splice(existingIndex, 1);
  }
  products.unshift(parsed.data);

  await saveProducts(products);

  return NextResponse.redirect(new URL("/admin/products", req.url));
}
