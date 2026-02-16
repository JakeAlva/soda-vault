import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listProducts } from "@/lib/store";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";

export default async function AdminProducts() {
  if (!requireAdmin()) redirect("/admin/login");
  const products = await listProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="mt-1 text-sm text-zinc-600">Manage listings.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Back</Link>
          <Link href="/admin/products/new" className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800">Add product</Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {products.map(p => (
          <Card key={p.id} className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <div className="truncate text-sm font-semibold">{p.title}</div>
                  <Badge status={p.status} />
                </div>
                <div className="mt-1 text-xs text-zinc-500">${p.price.toFixed(2)} • Qty {p.quantity} • {p.id}</div>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/products/${p.id}`} className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">
                  Edit
                </Link>
                <form action="/api/admin/products/delete" method="post">
                  <input type="hidden" name="id" value={p.id} />
                  <button className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </Card>
        ))}
        {products.length === 0 && <div className="text-sm text-zinc-600">No products yet.</div>}
      </div>
    </div>
  );
}
