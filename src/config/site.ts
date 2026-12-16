// Central site metadata. TODO markers = content still to be provided by Savas.
export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github";
}

const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/savas-erbas", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/saerbas", icon: "github" },
];

const name = "Savas Erbas";
const jobTitle = "Senior Software Engineer";
const location = "Region Stuttgart";

export const site = {
  name,
  initials: "SE",
  title: `${name} – ${jobTitle}`,
  jobTitle,
  focus: "Full Stack & AI Engineering",
  location,
  // TODO: current availability, shown in the hero
  availability: "Offen für neue Herausforderungen",
  description: `Portfolio von ${name}, ${jobTitle} aus der ${location} mit Fokus auf Frontend-Architektur, Cloud und AI-Engineering.`,
  locale: "de_DE",
  socials,
  email: "savas-erbas@live.de",
  // Postal address for Impressum and Datenschutz (§ 5 DDG: an address where you can be served).
  // TODO: fill in before the site goes live; the legal pages show a visible placeholder until then.
  address: null as readonly string[] | null,
} as const;
