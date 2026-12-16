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
  // Current employer, shown under the name
  employer: "Daimler Truck",
  description: `Persönliche Website von ${name}, ${jobTitle} aus der ${location}: beruflicher Werdegang und Schwerpunkte in Frontend-Architektur, Cloud und AI Engineering.`,
  locale: "de_DE",
  socials,
  email: "savas-erbas@live.de",
  // Postal address for Impressum and Datenschutz (§ 18 MStV / § 5 DDG: an address where you can be served).
  address: ["John-F.-Kennedy-Allee 55", "71686 Remseck am Neckar"] as readonly string[] | null,
} as const;
