import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";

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
    <PageHeader
      size="section"
      centered={centered}
      className={cn("max-w-3xl", centered && "mx-auto", className)}
      eyebrow={eyebrow}
      bold={title}
      description={description}
    />
  );
}
