import "@/app/prose.css";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { listPages } from "@/lib/store";

export default async function ContentPage({ params }: { params: { slug: string } }) {
  const pages = await listPages();
  const page = pages.find(p => p.slug === params.slug);
  if (!page) return notFound();

  return (
    <SiteShell>
      <h1 className="text-2xl font-semibold tracking-tight">{page.title}</h1>
      <div className="prose prose-zinc mt-6 max-w-none rounded-3xl bg-white p-6 shadow-soft ring-1 ring-zinc-100"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </SiteShell>
  );
}
