import type { Project } from "./types";

/**
 * Project collection. Newest-first ordering is handled by the registry;
 * entries here can be in any order. PLACEHOLDER content — replace before
 * launch.
 */
export const projects: Project[] = [
  {
    kind: "project",
    slug: "placeholder-project-one",
    title: "Placeholder Project One",
    date: "2026-03-01",
    summary:
      "A one-to-two sentence summary of the project: what it is, what it does, and why it was worth building.",
    stack: ["TypeScript", "Next.js"],
    sourceUrl: "https://github.com/CormacIB",
    body: [
      "Opening paragraph: the problem this project solves and the shape of the solution. A hiring engineer should know within a paragraph whether this is worth their time.",
      "Middle paragraphs: the interesting technical decisions — what was hard, what was traded off, what you would do differently. This is where depth is demonstrated.",
      "Closing paragraph: outcome and current status. Link to the source for the full picture.",
    ],
  },
  {
    kind: "project",
    slug: "placeholder-project-two",
    title: "Placeholder Project Two",
    date: "2025-11-15",
    summary:
      "Second placeholder entry, so list pages and the home page render with more than one item during development.",
    stack: ["Python"],
    body: [
      "Replace this entry with a real project write-up. Each body string renders as one paragraph.",
    ],
  },
];
