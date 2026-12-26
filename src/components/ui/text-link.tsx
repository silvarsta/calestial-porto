import type { ReactNode } from "react";
import Link from "next/link";

interface TextLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly external?: boolean;
}

const LINK_CLASSES =
  "type-button inline-flex min-h-11 items-center text-[var(--primary)] underline decoration-[var(--decorative-gold)] decoration-1 underline-offset-[6px] transition-[color,text-decoration-color] duration-[var(--duration-fast)] hover:text-[var(--foreground)] hover:decoration-[var(--primary)]";

export function TextLink({ href, children, className = "", external = false }: TextLinkProps) {
  const combined = `${LINK_CLASSES} ${className}`.trim();

  if (external || href.startsWith("mailto:") || href.startsWith("#")) {
    return (
      <a
        href={href}
        className={combined}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined}>
      {children}
    </Link>
  );
}
