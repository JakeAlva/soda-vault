import React from "react";

type Props = React.SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className = "", ...props }: Props) {
  return (
    <select
      className={`w-full rounded-2xl bg-white px-4 py-2 text-sm ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 ${className}`}
      {...props}
    />
  );
}
