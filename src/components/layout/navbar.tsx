"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/shared/container";
import { ThemeToggleCompact } from "@/features/theme/theme-toggle-compact";

const CREATIVE_MODE_ENABLED = false;

const NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-[var(--z-sticky)] transition-[background-color,border-color,padding,backdrop-filter,box-shadow] duration-[var(--duration-standard)] ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--background)]/82 py-2 backdrop-blur-md shadow-[var(--shadow-subtle)]"
          : "border-b border-transparent bg-transparent py-4"
      }`}
    >
      <Container className="flex items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Silvana Ovarista home"
          className="group inline-flex min-h-11 items-center gap-2.5 text-[var(--foreground)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-serif text-lg leading-none tracking-tight text-[var(--primary)] transition-colors group-hover:border-[var(--primary)]">
            SO
          </span>
          <span className="type-caption hidden font-medium sm:inline">Silvana Ovarista</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`type-nav relative inline-flex min-h-11 items-center gap-1.5 px-3 transition-colors ${
                  isActive
                    ? "text-[var(--primary)]"
                    : "text-[var(--foreground)] hover:text-[var(--primary)]"
                }`}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rotate-45 bg-[var(--decorative-gold)]"
                  />
                ) : null}
                <span>{item.label}</span>
              </a>
            );
          })}
          {CREATIVE_MODE_ENABLED ? null : null}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggleCompact />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="type-caption inline-flex min-h-11 items-center rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 text-[var(--foreground)] md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {/* Thin scroll progress line with moving diamond node */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-[var(--border)]/45"
      >
        <div
          className="relative h-full bg-[var(--primary)] transition-[width] duration-75"
          style={{ width: `${(progress * 100).toFixed(2)}%` }}
        >
          {progress > 0.01 ? (
            <span className="absolute -top-[2.5px] -right-[3px] block h-1.5 w-1.5 rotate-45 bg-[var(--decorative-gold)]" />
          ) : null}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--background)]/96 backdrop-blur-md md:hidden"
        >
          <Container className="flex flex-col py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`type-nav flex min-h-11 items-center justify-between border-b border-[var(--border)] py-3 last:border-b-0 ${
                    isActive ? "text-[var(--primary)]" : "text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rotate-45 bg-[var(--decorative-gold)]"
                    />
                  ) : null}
                </a>
              );
            })}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
