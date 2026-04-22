import { ButtonHTMLAttributes } from "react";

export function Button({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded-lg bg-accent px-4 py-2 font-medium text-slate-950 transition hover:brightness-110 disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}
