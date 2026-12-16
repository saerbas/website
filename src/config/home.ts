// Copy for the home page sections that is not a content collection.
// Edit the text here; the components only handle layout and motion.
import { site } from "@/config/site";

const careerStart = 2016;

export const hero = {
  // Each entry is one line of the large statement (the page h1).
  // TODO: personal pitch, keep it to two or three short lines
  statement: ["Software, die vom", "Interface bis in", "die Cloud trägt."],
  intro: `Ich bin ${site.name}, ${site.jobTitle} aus der ${site.location}. Seit ${careerStart} baue ich Web-Anwendungen, heute mit Schwerpunkt auf Cloud und AI bei Daimler Truck.`,
  // Floating badges around the statement (large screens only)
  badges: ["React", "Azure", "AI / LLMs", "TypeScript", "C# · .NET", "Python"],
};

// Running band of technologies below the hero
export const stack = [
  "React",
  "TypeScript",
  "Angular",
  "Micro Frontends",
  "Microsoft Azure",
  "C# · .NET",
  "Python",
  "FastAPI",
  "LLMs",
  "GSAP",
  "Docker",
  "PostgreSQL",
];

export const about = {
  // Scrubbed word by word while scrolling
  statement:
    "Ich verbinde das Gespür für Gestaltung aus meiner Agenturzeit mit der Sorgfalt, die Software im Konzernbetrieb braucht. Das Ergebnis sind Produkte, die schnell sind, gut aussehen und lange wartbar bleiben.",
  facts: [
    { value: `${new Date().getFullYear() - careerStart}+`, label: "Jahre Web-Entwicklung" },
    // "{stations}" is replaced with the number of entries in src/content/experience
    { value: "{stations}", label: "Stationen von Agentur bis Konzern" },
    { value: "iF", label: "Design Award für eine Kampagne" },
    { value: "B.Sc.", label: "Online-Medien, HS Furtwangen" },
  ],
  principles: [
    {
      title: "Ende zu Ende denken",
      text: "Vom Interface bis zur Cloud-Infrastruktur: Ich verstehe, wie die Teile zusammenspielen, und übernehme Verantwortung über Schichtgrenzen hinweg.",
    },
    {
      title: "Qualität, die man messen kann",
      text: "Tests, Performance-Budgets und Barrierefreiheit gehören für mich zur Definition of Done, nicht in ein späteres Ticket.",
    },
    {
      title: "Klar kommunizieren",
      text: "Aus der Kundenberatung weiß ich, wie man zwischen Fachbereich, Design und Technik übersetzt und Entscheidungen nachvollziehbar macht.",
    },
    {
      title: "Pragmatisch mit AI",
      text: "Ich setze AI dort ein, wo sie einen messbaren Unterschied macht, und baue sie so, dass sie im Betrieb verlässlich bleibt.",
    },
  ],
};

export const contact = {
  heading: ["Lassen Sie", "uns sprechen."],
  text: "Ob Festanstellung, Projekt oder ein erster Austausch: Ich freue mich über Ihre Nachricht.",
};
