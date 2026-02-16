import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className = "", variant = "primary", ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition shadow-sm";
  const v =
    variant === "primary"
      ? "bg-black text-white hover:bg-zinc-800"
      : variant === "secondary"
      ? "bg-white text-black ring-1 ring-zinc-200 hover:bg-zinc-50"
      : "bg-transparent text-black hover:bg-zinc-100";
  return <button className={`${base} ${v} ${className}`} {...props} />;
}
