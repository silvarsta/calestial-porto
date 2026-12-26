import type { ReactNode } from "react";

interface ContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly as?: "div" | "section" | "header" | "main" | "footer";
}

export function Container({ children, className = "", as: Tag = "div" }: ContainerProps) {
  return (
    <Tag
      className={`mx-auto w-full max-w-[var(--container-max)] px-[var(--gutter-mobile)] sm:px-8 md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)] ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
