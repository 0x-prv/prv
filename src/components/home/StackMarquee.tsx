import { TOOLS as techs } from "@/lib/tools";

/** The everyday toolkit, drifting slowly; pauses on hover. */
export function StackMarquee() {
  return (
    <section aria-label="Tools I use" className="group relative overflow-hidden border-y border-[color:var(--line)] py-8 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <ul className="flex w-max animate-marquee gap-14 [animation-duration:48s] group-hover:[animation-play-state:paused]">
        {[...techs, ...techs].map(({ name, icon: Icon }, i) => (
          <li key={`${name}-${i}`} aria-hidden={i >= techs.length} className="flex items-center gap-3 text-mist transition-colors duration-300 hover:text-bone">
            <Icon className="h-6 w-6 shrink-0" aria-hidden />
            <span className="whitespace-nowrap text-[1.05rem] tracking-[-0.01em]">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
