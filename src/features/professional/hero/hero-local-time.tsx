"use client";

import { useSyncExternalStore } from "react";

function subscribeClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(timer);
}

function getWibSnapshot(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function getServerSnapshot(): null {
  return null;
}

export function HeroLocalTime() {
  const time = useSyncExternalStore(subscribeClock, getWibSnapshot, getServerSnapshot);

  return (
    <span className="hidden font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--muted-foreground)] sm:inline-flex sm:items-center sm:gap-2">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-[var(--decorative-gold)]/80"
      />
      <span>{time ? `Local time · ${time} WIB` : "Local time · WIB"}</span>
    </span>
  );
}
