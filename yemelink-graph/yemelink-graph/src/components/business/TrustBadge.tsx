import { cn } from "@/lib/utils";

const LEVEL_STYLES: Record<string, string> = {
  UNVERIFIED: "text-paper-faint border-ink-border",
  BASIC: "text-paper-muted border-ink-border",
  STANDARD: "text-azure-400 border-azure-400/30",
  TRUSTED: "text-gold-400 border-gold-400/30",
  PREMIUM: "text-gold-400 border-gold-400/50 bg-gold-400/5",
};

export function TrustBadge({
  level,
  score,
}: {
  level: keyof typeof LEVEL_STYLES;
  score: number;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
        LEVEL_STYLES[level]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {level.charAt(0) + level.slice(1).toLowerCase()} · Trust {score.toFixed(1)}
    </div>
  );
}
