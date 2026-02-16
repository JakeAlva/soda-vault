"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";
import { Badge } from "@/components/Badge";

function claimLink(product: Product) {
  const phone = process.env.NEXT_PUBLIC_CONTACT_TEXT || "";
  const fb = process.env.NEXT_PUBLIC_CONTACT_FB || "";
  const text = encodeURIComponent(`Hi! I'd like to claim: ${product.title} — $${product.price.toFixed(2)} (Qty ${product.quantity}). Link: ${typeof window !== "undefined" ? window.location.origin : ""}/inventory/${product.id}`);
  if (fb) return fb;
  if (phone) return `sms:${phone}?&body=${text}`;
  return `mailto:?subject=Claim%20Item&body=${text}`;
}

export default function InventoryClient({ initial }: { initial: Product[] }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [type, setType] = useState<string>("all");
  const [brand, setBrand] = useState<string>("all");
  const [sort, setSort] = useState<string>("new");

  const brands = useMemo(() => Array.from(new Set(initial.map(p => p.brand).filter(Boolean))).sort() as string[], [initial]);

  const filtered = useMemo(() => {
    let items = [...initial];
    if (q.trim()) {
      const s = q.toLowerCase();
      items = items.filter(p =>
        (p.title + " " + (p.notes ?? "") + " " + (p.tags ?? []).join(" ") + " " + (p.brand ?? "")).toLowerCase().includes(s)
      );
    }
    if (status !== "all") items = items.filter(p => p.status === status);
    if (type !== "all") items = items.filter(p => (p.type ?? "Other") === type);
    if (brand !== "all") items = items.filter(p => (p.brand ?? "") === brand);

    items.sort((a,b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "title") return a.title.localeCompare(b.title);
      // new
      return (b.createdAt || "").localeCompare(a.createdAt || "");
    });
    return items;
  }, [initial, q, status, type, brand, sort]);

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search (brand, flavor, year, notes…)" />
          </div>
          <div className="md:col-span-2">
            <Select value={status} onChange={e => setStatus(e.target.value)}>
              <option value="all">All statuses</option>
              <option value="available">Available</option>
              <option value="hold">Hold</option>
              <option value="sold">Sold</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Select value={type} onChange={e => setType(e.target.value)}>
              <option value="all">All types</option>
              <option value="Can">Can</option>
              <option value="Bottle">Bottle</option>
              <option value="Pack">Pack</option>
              <option value="Other">Other</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Select value={brand} onChange={e => setBrand(e.target.value)}>
              <option value="all">All brands</option>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </Select>
          </div>
          <div className="md:col-span-1">
            <Select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="new">New</option>
              <option value="price-asc">$ ↑</option>
              <option value="price-desc">$ ↓</option>
              <option value="title">A–Z</option>
            </Select>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(p => (
          <Card key={p.id} className="overflow-hidden">
            <Link href={`/inventory/${p.id}`} className="block">
              <div className="aspect-[4/3] bg-zinc-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images?.[0] || "/placeholder.png"} alt={p.title} className="h-full w-full object-contain p-6" />
              </div>
            </Link>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/inventory/${p.id}`} className="line-clamp-2 text-sm font-semibold hover:underline">{p.title}</Link>
                  <div className="mt-1 text-xs text-zinc-500">${p.price.toFixed(2)} • Qty {p.quantity}</div>
                </div>
                <Badge status={p.status} />
              </div>
              <div className="mt-3 flex gap-2">
                <a
                  href={claimLink(p)}
                  className="flex-1 rounded-2xl bg-black px-4 py-2 text-center text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  Claim
                </a>
                <Link href={`/inventory/${p.id}`} className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black ring-1 ring-zinc-200 hover:bg-zinc-50">
                  Details
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-sm text-zinc-600">No results. Try clearing filters.</div>
      )}
    </div>
  );
}
