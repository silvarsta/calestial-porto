"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/shared/container";
import { ThemeToggleCompact } from "@/features/theme/theme-toggle-compact";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

const NAV_ITEMS = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "research", label: "Research", href: "/#research" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

function CelestialMonogram() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 36 36"
      fill="none"
      className="h-9 w-9 shrink-0 transition-transform duration-300 ease-[var(--ease-standard)] group-hover:scale-105"
    >
      {/* Delicate open orbital arc framing SO monogram (no square box) */}
      <path
        d="M 28.5 11.2 A 13.5 13.5 0 1 0 31.2 19.6"
        stroke="var(--decorative-gold)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <text
        x="17.5"
        y="22.8"
        textAnchor="middle"
        fill="var(--primary)"
        fontFamily="var(--font-serif)"
        fontSize="15"
        fontStyle="italic"
        letterSpacing="-0.04em"
      >
        SO
      </text>
      <path
        d="M 29.4 5.2 C 29.7 7.1 30.5 7.9 32.4 8.2 C 30.5 8.5 29.7 9.3 29.4 11.2 C 29.1 9.3 28.3 8.5 26.4 8.2 C 28.3 7.9 29.1 7.1 29.4 5.2 Z"
        fill="var(--decorative-gold)"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("work");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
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
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHome]);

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
          ? "border-b border-[var(--border)] bg-[var(--background)]/86 py-2 backdrop-blur-md shadow-[var(--shadow-subtle)]"
          : "border-b border-transparent bg-transparent py-3"
      }`}
    >
      <Container className="flex items-center justify-between gap-4">
        <Link
          href="/#top"
          aria-label="Silvanova home"
          className="group inline-flex min-h-11 items-center gap-2 text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
        >
          <CelestialMonogram />
          <span className="hidden font-serif text-[1.35rem] leading-none tracking-[-0.015em] text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)] sm:inline">
            Silvanova
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHome && activeId === item.id) || (isProjectsRoute && item.id === "work");
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`type-nav relative inline-flex min-h-11 items-center gap-1.5 px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "text-[var(--primary)]"
                    : "text-[var(--foreground)] hover:text-[var(--primary)]"
                }`}
              >
                {isActive ? (
                  <FourPointStar size={9} className="shrink-0 text-[var(--decorative-gold)]" />
                ) : null}
                <span>{item.label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-1.5 left-3 h-px bg-[var(--primary)]"
                  />
                ) : null}
              </Link>
            );
          })}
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
            className="type-caption inline-flex min-h-11 items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 text-[var(--foreground)] md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--background)]/96 backdrop-blur-md md:hidden"
        >
          <Container className="flex flex-col py-4">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (isHome && activeId === item.id) || (isProjectsRoute && item.id === "work");
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`type-nav flex min-h-11 items-center justify-between border-b border-[var(--border)] py-3 last:border-b-0 ${
                    isActive ? "text-[var(--primary)]" : "text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <FourPointStar size={10} className="text-[var(--decorative-gold)]" />
                  ) : null}
                </Link>
              );
            })}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
