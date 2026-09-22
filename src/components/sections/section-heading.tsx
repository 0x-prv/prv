import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--page-accent)] sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-pretty text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}