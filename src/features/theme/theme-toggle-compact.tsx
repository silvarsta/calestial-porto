"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function ThemeToggleCompact() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const isLight = mounted && theme === "light";
  const nextTheme = isLight ? "dark" : "light";
  const label = isLight ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      title={label}
      className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)]/70 text-[var(--foreground)] transition-[border-color,background-color,transform,color] duration-[var(--duration-fast)] hover:-translate-y-0.5 hover:border-[var(--decorative-gold)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
    >
      {/* Celestial Sun icon (shown in Dark Mode to switch to Light Mode) */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute h-[19px] w-[19px] text-[var(--decorative-gold)] transition-[opacity,transform] duration-300 ease-[var(--ease-standard)] ${
          mounted && !isLight
            ? "scale-100 rotate-0 opacity-100 group-hover:rotate-45"
            : "scale-75 -rotate-45 opacity-0"
        }`}
      >
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.45" />
        <path
          d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="18.2" cy="5.8" r="0.9" fill="var(--decorative-rose)" />
      </svg>

      {/* Celestial Crescent Moon & Star icon (shown in Light Mode to switch to Dark Mode) */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute h-[19px] w-[19px] text-[var(--primary)] transition-[opacity,transform] duration-300 ease-[var(--ease-standard)] ${
          isLight
            ? "scale-100 rotate-0 opacity-100 group-hover:-rotate-12"
            : "scale-75 rotate-45 opacity-0"
        }`}
      >
        <path
          d="M18.4 14.7A7.2 7.2 0 0 1 9.3 5.6a7.3 7.3 0 1 0 9.1 9.1Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M16.8 4.4c.2 1.2.8 1.8 2 2-1.2.2-1.8.8-2 2-.2-1.2-.8-1.8-2-2 1.2-.2 1.8-.8 2-2Z"
          fill="var(--decorative-gold)"
        />
      </svg>
    </button>
  );
}
