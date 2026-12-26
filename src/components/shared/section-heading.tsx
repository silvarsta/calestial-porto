interface SectionHeadingProps {
  readonly title: string;
  readonly italicAccent?: string;
  readonly eyebrow?: string;
  readonly description?: string;
  readonly as?: "h1" | "h2" | "h3" | "h4";
  readonly align?: "left" | "center";
  readonly className?: string;
}

const HEADING_SIZE_CLASS: Record<"h1" | "h2" | "h3" | "h4", string> = {
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
};

export function SectionHeading({
  title,
  italicAccent,
  eyebrow,
  description,
  as: HeadingTag = "h2",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`.trim()}>
      {eyebrow ? <span className="type-label text-[var(--secondary)]">{eyebrow}</span> : null}
      <HeadingTag className={`${HEADING_SIZE_CLASS[HeadingTag]} text-[var(--foreground)]`}>
        {title}
        {italicAccent ? (
          <>
            {" "}
            <span className="type-italic-accent">{italicAccent}</span>
          </>
        ) : null}
      </HeadingTag>
      {description ? (
        <p className="type-body text-[var(--muted-foreground)]">{description}</p>
      ) : null}
    </div>
  );
}
