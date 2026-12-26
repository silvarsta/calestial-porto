import { profile } from "@/content/profile";
import { Container } from "@/components/shared/container";
import { AuroraBackground } from "@/components/celestial/aurora-background";

export default function HomePage() {
  const [firstName, ...restName] = profile.name.split(" ");
  const lastName = restName.join(" ");

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <AuroraBackground />
      <Container
        as="main"
        className="relative z-[var(--z-content)] flex min-h-dvh flex-col justify-center gap-3 py-16"
      >
        <h1 className="type-h1 text-[var(--foreground)]">
          {firstName}
          {lastName ? (
            <>
              {" "}
              <span className="type-italic-accent">{lastName}</span>
            </>
          ) : null}
        </h1>
        <p className="type-lead text-[var(--foreground)]">{profile.role}</p>
        <p className="type-body text-[var(--muted-foreground)]">Project foundation is ready.</p>
      </Container>
    </div>
  );
}
