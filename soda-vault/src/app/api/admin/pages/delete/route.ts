import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { listPages, savePages } from "@/lib/store";

export async function POST(req: Request) {
  if (!requireAdmin()) return NextResponse.redirect(new URL("/admin/login", req.url));
  const form = await req.formData();
  const slug = String(form.get("slug") || "");
  const pages = await listPages();
  const next = pages.filter(p => p.slug !== slug);
  await savePages(next);
  return NextResponse.redirect(new URL("/admin/pages", req.url));
}
