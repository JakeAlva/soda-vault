import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "sv_admin";

function hmac(data: string, secret: string) {
  return crypto.createHmac("sha256", secret).update(data).digest("hex");
}

export function isAuthEnabled() {
  return !!process.env.SESSION_SECRET && !!process.env.ADMIN_USERNAME && !!process.env.ADMIN_PASSWORD;
}

export function verifyAdmin(username: string, password: string) {
  return username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD;
}

export function setAdminSession() {
  const secret = process.env.SESSION_SECRET || "";
  const issued = Date.now().toString();
  const sig = hmac(issued, secret);
  const value = `${issued}.${sig}`;
  cookies().set(COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export function clearAdminSession() {
  cookies().set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
}

export function requireAdmin(): boolean {
  const secret = process.env.SESSION_SECRET || "";
  const c = cookies().get(COOKIE_NAME)?.value;
  if (!c || !secret) return false;
  const [issued, sig] = c.split(".");
  if (!issued || !sig) return false;
  return hmac(issued, secret) === sig;
}
