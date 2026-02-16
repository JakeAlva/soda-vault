import Link from "next/link";
import React from "react";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const city = process.env.NEXT_PUBLIC_PICKUP_CITY || "";
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="sticky top-0 z-20 border-b border-zinc-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-2xl bg-black" />
            <span className="text-sm font-semibold tracking-tight">Vault</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/inventory" className="text-zinc-700 hover:text-black">Inventory</Link>
            <Link href="/pages/payments" className="text-zinc-700 hover:text-black">Payments</Link>
            <Link href="/pages/pickup-shipping" className="text-zinc-700 hover:text-black">Pickup/Shipping</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
      <footer className="border-t border-zinc-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} Vault — private collection listings.</span>
            <span>{city}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
