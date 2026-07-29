import { cn } from "@/lib/utils";
import { AnimatedText } from "@/components/shared/motion-extras";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-sm font-semibold tracking-widest uppercase",
            light ? "text-gold" : "text-primary"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <AnimatedText
        as="h2"
        text={title}
        className={cn(
          "text-3xl font-semibold tracking-tight text-balance sm:text-4xl",
          light ? "text-navy-foreground" : "text-foreground"
        )}
      />
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-navy-foreground/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
