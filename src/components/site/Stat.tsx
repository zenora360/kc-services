import { cn } from "@/lib/utils";

interface StatProps {
  value: string;
  label: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const SIZE: Record<NonNullable<StatProps["size"]>, string> = {
  sm: "text-3xl",
  md: "text-4xl",
  lg: "text-4xl md:text-5xl",
};

export const Stat = ({ value, label, className, size = "md" }: StatProps) => (
  <div className={className}>
    <p className={cn("font-display text-foreground", SIZE[size])}>{value}</p>
    <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
      {label}
    </p>
  </div>
);

interface StatGridProps {
  items: ReadonlyArray<readonly [string, string]>;
  className?: string;
}

export const StatGrid = ({ items, className }: StatGridProps) => (
  <div className={cn("grid gap-px bg-border", className)}>
    {items.map(([n, l]) => (
      <div key={l} className="bg-surface p-8">
        <Stat value={n} label={l} size="lg" />
      </div>
    ))}
  </div>
);
