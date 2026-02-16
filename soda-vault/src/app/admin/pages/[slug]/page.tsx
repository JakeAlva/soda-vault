import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listPages } from "@/lib/store";
import { Card } from "@/components/Card";
import PageForm from "../PageForm";

export default async function EditPage({ params }: { params: { slug: string } }) {
  if (!requireAdmin()) redirect("/admin/login");
  const pages = await listPages();
  const page = pages.find(p => p.slug === params.slug);
  if (!page) redirect("/admin/pages");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Edit page</h1>
          <p className="mt-1 text-sm text-zinc-600">/pages/{page.slug}</p>
        </div>
        <Link href="/admin/pages" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Back</Link>
      </div>

      <Card className="mt-6 p-6">
        <form action="/api/admin/pages/upsert" method="post" className="space-y-6">
          <input type="hidden" name="originalSlug" value={page.slug} />
          <PageForm page={page} />
          <div className="flex justify-end">
            <button className="rounded-2xl bg-black px-5 py-2 text-sm font-semibold text-white hover:bg-zinc-800" type="submit">Save changes</button>
          </div>
        </form>
      </Card>
    </div>
  );
}
