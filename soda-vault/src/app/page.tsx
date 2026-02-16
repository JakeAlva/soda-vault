import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Card } from "@/components/Card";
import { listProducts } from "@/lib/store";
import { Badge } from "@/components/Badge";

export default async function HomePage() {
  const products = await listProducts();
  const available = products.filter(p => p.status === "available").slice(0, 8);
  return (
    <SiteShell>
      <section className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            A clean, modern way to browse my collection.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
            Everything here is listed as-is. Claim items via message and pay with your preferred method (no checkout fees).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/inventory" className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800">
              Browse inventory
            </Link>
            <Link href="/pages/payments" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black ring-1 ring-zinc-200 hover:bg-zinc-50">
              Payment methods
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2 text-xs text-zinc-500">
            {["Venmo", "Cash App", "Zelle", "Apple Pay", "Cash"].map(x => (
              <span key={x} className="rounded-full bg-white px-3 py-1 ring-1 ring-zinc-100">{x}</span>
            ))}
          </div>
        </div>
        <div className="md:col-span-5">
          <Card className="p-6">
            <div className="text-xs font-semibold text-zinc-500">Highlights</div>
            <div className="mt-3 space-y-3">
              {available.length === 0 ? (
                <div className="text-sm text-zinc-600">No items listed yet. Add listings from the admin panel.</div>
              ) : available.map(p => (
                <Link key={p.id} href={`/inventory/${p.id}`} className="flex items-center justify-between rounded-2xl px-3 py-2 hover:bg-zinc-50">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{p.title}</div>
                    <div className="text-xs text-zinc-500">${p.price.toFixed(2)} • Qty {p.quantity}</div>
                  </div>
                  <Badge status={p.status} />
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="text-lg font-semibold">How it works</h2>
          <Link href="/inventory" className="text-sm text-zinc-600 hover:text-black">View all</Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ["Browse", "Use search + filters to find exactly what you want."],
            ["Claim", "Tap “Claim” to message me with the item link."],
            ["Pay + Pickup", "Pay via your preferred app, then pickup or ship."],
          ].map(([t,d]) => (
            <Card key={t} className="p-6">
              <div className="text-sm font-semibold">{t}</div>
              <div className="mt-2 text-sm text-zinc-600">{d}</div>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
