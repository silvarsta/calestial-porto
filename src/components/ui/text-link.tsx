import type { ReactNode } from "react";
import Link from "next/link";

interface TextLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly external?: boolean;
}

const LINK_CLASSES =
  "type-button relative inline-flex min-h-11 items-center text-[var(--primary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--foreground)] after:absolute after:right-0 after:bottom-2 after:left-0 after:h-px after:origin-left after:scale-x-100 after:bg-[var(--decorative-gold)] after:transition-[transform,background-color] after:duration-[var(--duration-standard)] after:ease-[var(--ease-standard)] hover:after:scale-x-[1.02] hover:after:bg-[var(--primary)]";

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
