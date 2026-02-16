import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { Card } from "@/components/Card";

export default function AdminHome() {
  if (!requireAdmin()) redirect("/admin/login");
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Admin</h1>
          <p className="mt-1 text-sm text-zinc-600">Add, edit, and delete listings — no code needed.</p>
        </div>
        <form action="/admin/logout" method="post">
          <button className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Logout</button>
        </form>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Link href="/admin/products" className="block">
          <Card className="p-6 hover:bg-zinc-50">
            <div className="text-sm font-semibold">Products</div>
            <div className="mt-2 text-sm text-zinc-600">Create, edit, delete, upload photos, mark sold/hold.</div>
          </Card>
        </Link>
        <Link href="/admin/pages" className="block">
          <Card className="p-6 hover:bg-zinc-50">
            <div className="text-sm font-semibold">Pages</div>
            <div className="mt-2 text-sm text-zinc-600">Add and delete site pages (payments, shipping, etc.).</div>
          </Card>
        </Link>
      </div>

      <div className="mt-8 text-xs text-zinc-500">
        Tip: set <code className="rounded bg-zinc-100 px-1 py-0.5">NEXT_PUBLIC_CONTACT_TEXT</code> to your phone number for the Claim button.
      </div>
    </div>
  );
}
