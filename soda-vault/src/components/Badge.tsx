import React from "react";

const map: Record<string, string> = {
  available: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  hold: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  sold: "bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200",
};

export function Badge({ status }: { status: "available" | "hold" | "sold" }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${map[status] || map.sold}`}>
      {status.toUpperCase()}
    </span>
  );
}
