import { NextResponse } from "next/server";
import { setAdminSession, verifyAdmin } from "@/lib/auth";

export async function POST(req: Request) {
  const form = await req.formData();
  const username = String(form.get("username") || "");
  const password = String(form.get("password") || "");

  if (!verifyAdmin(username, password)) {
    return NextResponse.redirect(new URL("/admin/login?error=1", req.url));
  }

  setAdminSession();
  return NextResponse.redirect(new URL("/admin", req.url));
}
