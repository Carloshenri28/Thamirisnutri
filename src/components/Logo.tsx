export function Logo({ className = "", align = "left" }: { className?: string; align?: "left" | "center" }) {
  return (
    <div className={`leading-tight ${align === "center" ? "text-center" : ""} ${className}`}>
      <div className="font-display text-xl tracking-[0.2em] uppercase text-foreground">Thamiris Rezende</div>
      <div className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mt-1">Nutricionista</div>
    </div>
  );
}
