import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TechBadgeProps = {
  label: string;
  variant?: "default" | "outline" | "gold" | "glass";
  className?: string;
};

export function TechBadge({
  label,
  variant = "outline",
  className,
}: TechBadgeProps) {
  if (variant === "gold") {
    return (
      <Badge
        className={cn(
          "border-gold/40 bg-gold/15 text-gold-foreground hover:bg-gold/25",
          className
        )}
      >
        {label}
      </Badge>
    );
  }

  if (variant === "glass") {
    return (
      <Badge
        className={cn(
          "border-white/15 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15",
          className
        )}
      >
        {label}
      </Badge>
    );
  }

  return (
    <Badge variant={variant === "default" ? "default" : "outline"} className={className}>
      {label}
    </Badge>
  );
}
