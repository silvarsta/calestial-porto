export function GlobalAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Hero upper-right rose & lavender diffusion */}
      <div
        className="motion-glow-breathe absolute -top-[120px] right-[-10%] h-[820px] w-[72vw] min-w-[540px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 58% 42%, var(--atmo-rose) 0%, var(--atmo-lavender) 46%, transparent 76%)",
        }}
      />

      {/* Selected Work soft lavender & blush drift */}
      <div
        className="absolute top-[16%] left-[-12%] h-[900px] w-[66vw] min-w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 56% at 44% 50%, var(--atmo-lavender) 0%, var(--atmo-rose) 44%, transparent 76%)",
        }}
      />

      {/* About Me warm champagne & pearl glow */}
      <div
        className="absolute top-[33%] right-[-10%] h-[860px] w-[62vw] min-w-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 58% 54% at 55% 50%, var(--atmo-champagne) 0%, var(--atmo-rose) 44%, transparent 76%)",
        }}
      />

      {/* Skills soft violet atmosphere */}
      <div
        className="absolute top-[48%] left-[12%] h-[880px] w-[76vw] min-w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 58% 52% at 56% 48%, var(--atmo-lavender) 0%, transparent 74%)",
        }}
      />

      {/* Continuous Experience -> Research -> Contact rose & violet cosmic nebula (no hard section edges!) */}
      <div
        className="motion-glow-breathe absolute top-[66%] right-[-14%] h-[1260px] w-[86vw] min-w-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 52% at 52% 48%, var(--atmo-rose) 0%, var(--atmo-lavender) 46%, transparent 76%)",
        }}
      />

      {/* Contact & Footer soft closing blush diffusion */}
      <div
        className="absolute right-0 bottom-0 left-0 h-[760px]"
        style={{
          background:
            "radial-gradient(ellipse 74% 62% at 50% 94%, var(--atmo-rose) 0%, var(--atmo-lavender) 44%, transparent 78%)",
        }}
      />
    </div>
  );
}
