import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

const base =
  "group inline-flex min-h-11 items-center gap-3 rounded-md px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.2em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent-from)]";

const variants: Record<Variant, string> = {
  primary:
    "border border-transparent bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] font-semibold text-black shadow-[0_14px_40px_-12px_var(--accent-from)] hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-10px_var(--accent-to)]",
  ghost:
    "border border-white/15 text-zinc-300 hover:border-white/35 hover:text-white",
};

export function ActionButton({
  href,
  children,
  variant = "ghost",
  external = false,
  className = "",
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
