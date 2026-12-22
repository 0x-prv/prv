import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "react-icons";
import { Arrow } from "@/components/site/Arrow";

type Props = {
  href: string;
  external?: boolean;
  title: string;
  desc: string;
  icon: IconType;
  /** Grid placement and small-screen height, on the outer wrapper. */
  className?: string;
  /** Entrance delay, after the intro. */
  delay: number;
  /** "split" puts the children in a right-hand column, full height. */
  layout?: "stack" | "split";
  /** Extra content under the description in a split card. */
  aside?: ReactNode;
  children?: ReactNode;
};

/**
 * One tile of the home bento: the whole card is the link to its page. It
 * fades up after the intro, lifts on hover and carries a warm light that
 * follows the pointer (set by BentoSpotlight).
 */
export function BentoCard({
  href,
  external,
  title,
  desc,
  icon: Icon,
  className = "",
  delay,
  layout = "stack",
  aside,
  children,
}: Props) {
  const head = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="bento-icon brand-gradient grid h-8 w-8 shrink-0 place-items-center rounded-[0.65rem] text-[#120806] shadow-[0_8px_20px_-8px_#ff6a3d] transition-transform duration-500 ease-[var(--ease-out-expo)]">
            <Icon aria-hidden className="h-4 w-4" />
          </span>
          <h2 className="text-[0.78rem] font-semibold uppercase tracking-[0.15em] text-bone">{title}</h2>
        </div>
        <span className="bento-arrow mt-1 text-mist transition-[transform,color] duration-500 ease-[var(--ease-out-expo)]">
          <Arrow className="h-3.5 w-3.5" />
        </span>
      </div>
      <p className="mt-2 text-pretty text-[0.86rem] leading-snug text-mist lg:line-clamp-2 [@media(min-width:1024px)_and_(max-height:700px)]:hidden">{desc}</p>
    </>
  );

  const cardCls =
    "bento-card group flex h-full overflow-hidden rounded-[1.35rem] border border-[color:var(--line)] p-4 outline-none sm:p-[1.1rem]";

  const body =
    layout === "split" ? (
      <div className="grid h-full w-full gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)]">
        <div className="flex min-h-0 flex-col">
          {head}
          {aside ? <div className="mt-auto pt-3">{aside}</div> : null}
        </div>
        <div className="relative min-h-[9rem] md:min-h-0">{children}</div>
      </div>
    ) : (
      <div className="flex h-full w-full flex-col">
        {head}
        <div className="relative mt-3 min-h-0 flex-1">{children}</div>
      </div>
    );

  return (
    <div className={`bento-in min-w-0 ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="hover" className={cardCls}>
          {body}
        </a>
      ) : (
        <Link href={href} data-cursor="hover" className={cardCls}>
          {body}
        </Link>
      )}
    </div>
  );
}
