interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "muted";
}

const variants = {
  default: "bg-surface-elevated text-foreground border border-border",
  accent: "bg-accent/15 text-accent border border-accent/25",
  muted: "bg-surface text-muted border border-border-subtle",
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
