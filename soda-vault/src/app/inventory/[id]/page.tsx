import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { listProducts } from "@/lib/store";
import { Badge } from "@/components/Badge";

function claimHref(title: string) {
  const phone = process.env.NEXT_PUBLIC_CONTACT_TEXT || "";
  const fb = process.env.NEXT_PUBLIC_CONTACT_FB || "";
  const text = encodeURIComponent(`Hi! I'd like to claim: ${title}.`);
  if (fb) return fb;
  if (phone) return `sms:${phone}?&body=${text}`;
  return `mailto:?subject=Claim%20Item&body=${text}`;
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const products = await listProducts();
  const p = products.find(x => x.id === params.id);
  if (!p) return notFound();

  return (
    <SiteShell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/inventory" className="text-sm text-zinc-600 hover:text-black">← Back to inventory</Link>
        <Badge status={p.status} />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="rounded-3xl bg-white shadow-soft ring-1 ring-zinc-100">
            <div className="aspect-[4/3] bg-zinc-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.images?.[0] || "/placeholder.png"} alt={p.title} className="h-full w-full object-contain p-10" />
            </div>
          </div>
          {p.images?.length > 1 && (
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {p.images.slice(1).map((src, i) => (
                <div key={i} className="rounded-3xl bg-white shadow-soft ring-1 ring-zinc-100">
                  <div className="aspect-[4/3] bg-zinc-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${p.title} ${i+2}`} className="h-full w-full object-contain p-6" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-5">
          <h1 className="text-2xl font-semibold tracking-tight">{p.title}</h1>
          <div className="mt-2 text-sm text-zinc-600">${p.price.toFixed(2)} • Qty {p.quantity}</div>

          <div className="mt-6 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-zinc-100">
            <div className="text-xs font-semibold text-zinc-500">Details</div>
            <div className="mt-3 space-y-2 text-sm">
              {p.brand && <div><span className="text-zinc-500">Brand:</span> {p.brand}</div>}
              {p.type && <div><span className="text-zinc-500">Type:</span> {p.type}</div>}
              {p.year && <div><span className="text-zinc-500">Year:</span> {p.year}</div>}
              {p.notes && <div className="pt-2 text-zinc-700">{p.notes}</div>}
            </div>
            <div className="mt-4 flex gap-2">
              <a href={claimHref(p.title)} className="flex-1 rounded-2xl bg-black px-4 py-2 text-center text-sm font-semibold text-white hover:bg-zinc-800">
                Claim this item
              </a>
              <a href="/pages/payments" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black ring-1 ring-zinc-200 hover:bg-zinc-50">
                Payments
              </a>
            </div>
            <div className="mt-3 text-xs text-zinc-500">
              Paying via Venmo/Cash App/Zelle/Apple Pay/cash. Pickup or shipping by arrangement.
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
