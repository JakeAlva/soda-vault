"use client";
import { useState } from "react";
import { Input } from "@/components/Input";

export default function PageForm({ page }: { page?: { slug: string; title: string; content: string } }) {
  const [content, setContent] = useState(page?.content ?? "<p></p>");
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-zinc-600">Slug</label>
          <Input name="slug" defaultValue={page?.slug ?? ""} placeholder="payments" required />
          <p className="mt-1 text-xs text-zinc-500">Lowercase, dashes only.</p>
        </div>
        <div>
          <label className="text-xs font-semibold text-zinc-600">Title</label>
          <Input name="title" defaultValue={page?.title ?? ""} placeholder="Payments" required />
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-zinc-600">Content (HTML)</label>
        <textarea
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mt-1 w-full rounded-3xl bg-white px-4 py-3 text-sm ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900"
          rows={10}
          placeholder="<p>Accepted: Venmo, Cash App…</p>"
        />
        <p className="mt-1 text-xs text-zinc-500">Simple HTML only. (You can paste from ChatGPT.)</p>
      </div>
    </div>
  );
}
