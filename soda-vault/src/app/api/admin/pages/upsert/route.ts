import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { listPages, savePages } from "@/lib/store";
import { PageSchema } from "@/lib/validate";

export async function POST(req: Request) {
  if (!requireAdmin()) return NextResponse.redirect(new URL("/admin/login", req.url));
  const form = await req.formData();
  const originalSlug = String(form.get("originalSlug") || "");
  const slug = String(form.get("slug") || "").trim();
  const title = String(form.get("title") || "").trim();
  const content = String(form.get("content") || "").trim();

  const parsed = PageSchema.safeParse({ slug, title, content });
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const pages = await listPages();
  const next = pages.filter(p => p.slug !== (originalSlug || slug));
  next.push(parsed.data);
  await savePages(next);
  return NextResponse.redirect(new URL("/admin/pages", req.url));
}
