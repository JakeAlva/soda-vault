import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listPages } from "@/lib/store";
import { Card } from "@/components/Card";

export default async function AdminPages() {
  if (!requireAdmin()) redirect("/admin/login");
  const pages = await listPages();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Pages</h1>
          <p className="mt-1 text-sm text-zinc-600">Add/edit/delete content pages.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Back</Link>
          <Link href="/admin/pages/new" className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800">Add page</Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {pages.map(p => (
          <Card key={p.slug} className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold">{p.title}</div>
                <div className="mt-1 text-xs text-zinc-500">/pages/{p.slug}</div>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/pages/${p.slug}`} className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Edit</Link>
                <form action="/api/admin/pages/delete" method="post">
                  <input type="hidden" name="slug" value={p.slug} />
                  <button className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Delete</button>
                </form>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
