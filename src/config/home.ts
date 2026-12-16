// Copy for the home page that is not a content collection.
// Edit the text here; the components only handle layout and motion.
import { site } from "@/config/site";

const careerStart = 2016;

// One sentence under the name in the profile column
export const intro = `Seit ${careerStart} in der Webentwicklung tätig, derzeit bei ${site.employer} in Stuttgart. Schwerpunkte: Micro-Frontend-Architekturen, Cloud-Anwendungen in Azure und KI-gestützte Entwicklung.`;

// "Über mich" section, one entry per paragraph
export const about = [
  "Meine berufliche Laufbahn begann in Digitalagenturen. Dort entwickelte ich Frontends für dm.de und porsche.com und wirkte an der mit dem iF Design Award ausgezeichneten Kampagnen-Website zum neuen Porsche Macan mit.",
  "Bei der adesso SE entwickelte ich Frontends mit React und Angular für Kunden aus Automotive und Industrie und übernahm später die technische Leitung, überwiegend in Micro-Frontend-Architekturen.",
  "Seit 2022 bin ich als DevOps Frontend Developer bei der Daimler Truck AG tätig. Dort verantworte ich zentrale Architekturentscheidungen im Frontend und entwickle Micro Frontends im Nx-Monorepo sowie Full-Stack-Anwendungen, einschließlich ihres Betriebs in der Azure Cloud.",
  "Ich habe Online-Medien an der Hochschule Furtwangen studiert (B.Sc.). Über die Arbeit hinaus verfolge ich die Entwicklungen in KI und Hardware; privat gilt mein Interesse dem Fußball.",
];

// Sections of the home page, in order. Drives the index in the profile column.
export const sections = [
  { id: "ueber-mich", label: "Über mich" },
  { id: "werdegang", label: "Werdegang" },
  { id: "schwerpunkte", label: "Schwerpunkte" },
] as const;
