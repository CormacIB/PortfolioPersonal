import type { Note } from "./types";

/**
 * Notes collection: shorter technical write-ups that aren't full projects or
 * papers. PLACEHOLDER content — replace before launch.
 */
export const notes: Note[] = [
  {
    kind: "note",
    slug: "placeholder-note",
    title: "A Placeholder Note on Some Technical Topic",
    date: "2026-02-10",
    summary:
      "Notes are short: a single idea, observation, or technique, written up in a few paragraphs.",
    body: [
      "Replace with a real note. Each string in this array renders as one paragraph on the note's page.",
    ],
  },
];
