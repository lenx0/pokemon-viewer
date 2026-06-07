import { TYPE_COLORS } from "@/lib/constants";
import { cn, titleCase } from "@/lib/utils";
import type { PokemonTypeName } from "@/types/pokemon";

interface TypeBadgeProps {
  type: PokemonTypeName;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function TypeBadge({ type, size = "md", className }: TypeBadgeProps) {
  const c = TYPE_COLORS[type];
  const sizes = {
    sm: "h-6 px-2.5 text-[11px]",
    md: "h-7 px-3 text-xs",
    lg: "h-9 px-4 text-sm",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wide shadow-sm",
        sizes[size],
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${c.from}, ${c.to})`,
        color: c.text,
        boxShadow: `0 4px 16px -4px rgba(${c.glow}, 0.6)`,
      }}
    >
      {titleCase(type)}
    </span>
  );
}
