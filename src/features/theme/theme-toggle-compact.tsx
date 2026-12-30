"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const ORDER = ["light", "dark", "system"] as const;
type ThemeChoice = (typeof ORDER)[number];

const emptySubscribe = () => () => {};

function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const LABELS: Record<ThemeChoice, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

export function ThemeToggleCompact() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const current: ThemeChoice =
    mounted && (theme === "light" || theme === "dark" || theme === "system") ? theme : "system";
  const next: ThemeChoice = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length] ?? "system";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Color theme: ${LABELS[current]}. Click to switch to ${LABELS[next]}.`}
      className="type-caption inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-[var(--foreground)] transition-[background-color,border-color,transform] duration-[var(--duration-fast)] hover:-translate-y-0.5 hover:border-[var(--primary)]"
    >
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rotate-45 border border-[var(--primary)]"
        style={{
          backgroundColor:
            current === "dark"
              ? "var(--primary)"
              : current === "light"
                ? "var(--decorative-gold)"
                : "transparent",
        }}
      />
      <span>{mounted ? LABELS[current] : "Theme"}</span>
    </button>
  );
}
