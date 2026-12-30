import type { SocialLinkRecord } from "@/features/projects/model";

export const socialLinks: readonly SocialLinkRecord[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:silvarsta29@gmail.com",
    handle: "silvarsta29@gmail.com",
    kind: "email",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/silvarsta",
    handle: "github.com/silvarsta",
    kind: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/silvana-ovarista/",
    handle: "linkedin.com/in/silvana-ovarista",
    kind: "linkedin",
  },
];
