"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";

export default function ProductForm({ product }: { product?: Product }) {
  const [tags, setTags] = useState((product?.tags ?? []).join(", "));
  const [images, setImages] = useState((product?.images ?? []).join("\n"));

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-zinc-600">ID (unique)</label>
          <Input name="id" defaultValue={product?.id ?? ""} placeholder="e.g. mtndew-trashed-apple-12oz" required />
          <p className="mt-1 text-xs text-zinc-500">Lowercase, dashes only. Used in the URL.</p>
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Title</label>
          <Input name="title" defaultValue={product?.title ?? ""} placeholder="Mountain Dew Trashed Apple (12 oz can)" required />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <div>
          <label className="text-xs font-semibold text-zinc-600">Price</label>
          <Input name="price" type="number" step="0.01" defaultValue={product?.price ?? 0} required />
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Quantity</label>
          <Input name="quantity" type="number" step="1" defaultValue={product?.quantity ?? 1} required />
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Status</label>
          <Select name="status" defaultValue={product?.status ?? "available"}>
            <option value="available">Available</option>
            <option value="hold">Hold</option>
            <option value="sold">Sold</option>
          </Select>
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Type</label>
          <Select name="type" defaultValue={product?.type ?? "Can"}>
            <option value="Can">Can</option>
            <option value="Bottle">Bottle</option>
            <option value="Pack">Pack</option>
            <option value="Other">Other</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div>
          <label className="text-xs font-semibold text-zinc-600">Brand</label>
          <Input name="brand" defaultValue={product?.brand ?? ""} placeholder="Mountain Dew" />
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Year (optional)</label>
          <Input name="year" defaultValue={product?.year ?? ""} placeholder="e.g. 2022" />
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Tags (comma separated)</label>
          <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="discontinued, sealed, rare" />
          <input type="hidden" name="tags" value={tags} />
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-zinc-600">Notes</label>
        <textarea
          name="notes"
          defaultValue={product?.notes ?? ""}
          className="mt-1 w-full rounded-3xl bg-white px-4 py-3 text-sm ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900"
          rows={4}
          placeholder="Condition, provenance, pickup/shipping notes…"
        />
      </div>

      <div>
        <label className="text-xs font-semibold text-zinc-600">Images (one per line)</label>
        <textarea
          value={images}
          onChange={(e) => setImages(e.target.value)}
          className="mt-1 w-full rounded-3xl bg-white px-4 py-3 text-sm ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900"
          rows={3}
          placeholder={"/uploads/your-photo-1.png\n/uploads/your-photo-2.png"}
        />
        <input type="hidden" name="images" value={images} />
        <p className="mt-1 text-xs text-zinc-500">Put files in <code className="rounded bg-zinc-100 px-1 py-0.5">public/uploads</code> and reference them here.</p>
      </div>

      <div>
        <label className="text-xs font-semibold text-zinc-600">Upload a photo</label>
        <input name="file" type="file" accept="image/*" className="mt-2 block w-full text-sm" />
        <p className="mt-1 text-xs text-zinc-500">Uploads to <code className="rounded bg-zinc-100 px-1 py-0.5">/public/uploads</code> (Node server). Some hosts don’t allow persistent writes.</p>
      </div>
    </div>
  );
}
