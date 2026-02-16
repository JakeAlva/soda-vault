import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { listProducts, saveProducts } from "@/lib/store";

export async function POST(req: Request) {
  if (!requireAdmin()) return NextResponse.redirect(new URL("/admin/login", req.url));
  const form = await req.formData();
  const id = String(form.get("id") || "");
  const products = await listProducts();
  const next = products.filter(p => p.id !== id);
  await saveProducts(next);
  return NextResponse.redirect(new URL("/admin/products", req.url));
}
