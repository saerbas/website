// Copy for the home page that is not a content collection.
// Edit the text here; the components only handle layout and motion.
import { site } from "@/config/site";

const careerStart = 2016;

// One sentence under the name in the profile column
export const intro = `Ich baue Web-Anwendungen seit ${careerStart}. Heute bei ${site.employer} in Stuttgart, mit Fokus auf Micro-Frontend-Architekturen, Azure und KI-gestützte Entwicklung.`;

// "Über mich" section, one entry per paragraph
export const about = [
  "Angefangen habe ich in der Agentur: Frontend für dm.de und porsche.com, darunter die mit dem iF Design Award ausgezeichnete Kampagne zum neuen Macan.",
  "Bei adesso habe ich in Kundenprojekten aus Automotive und Industrie Frontends mit React und Angular gebaut und später technisch geleitet, meist als Micro-Frontend-Architektur. Seit 2022 bin ich bei Daimler Truck als DevOps Frontend Developer: Micro Frontends im Nx-Monorepo, Full-Stack-Anwendungen und ihr Betrieb in Azure.",
  "Studiert habe ich Online-Medien an der Hochschule Furtwangen (B.Sc.). Abseits vom Code interessieren mich KI, neue Hardware und Fußball.",
];

// Sections of the home page, in order. Drives the index in the profile column.
export const sections = [
  { id: "ueber-mich", label: "Über mich" },
  { id: "werdegang", label: "Werdegang" },
  { id: "schwerpunkte", label: "Schwerpunkte" },
] as const;
