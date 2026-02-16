import React from "react";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl bg-white shadow-soft ring-1 ring-zinc-100 ${className}`}>{children}</div>;
}
