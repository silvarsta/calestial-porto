"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

type ThemeOption = "light" | "dark";

const THEME_OPTIONS: readonly { readonly value: ThemeOption; readonly label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface ThemeSelectorProps {
  readonly className?: string;
}

export function ThemeSelector({ className = "" }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useIsMounted();

  const selectedTheme: ThemeOption = mounted && theme === "light" ? "light" : "dark";

  return (
    <div className={`inline-flex flex-col gap-1.5 ${className}`.trim()}>
      <div
        role="radiogroup"
        aria-label="Color theme"
        className="inline-flex w-fit items-center gap-1 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] p-1"
      >
        {THEME_OPTIONS.map((option) => {
          const isSelected = selectedTheme === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setTheme(option.value)}
              className={`type-button min-h-11 min-w-11 rounded-[var(--radius-sm)] px-3.5 transition-colors duration-[var(--duration-fast)] ${
                isSelected
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-subtle)]"
                  : "text-[var(--foreground)] hover:bg-[var(--accent)]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="type-caption text-[var(--muted-foreground)]" aria-live="polite">
        Active: {mounted ? selectedTheme : "dark"}
      </p>
    </div>
  );
}
