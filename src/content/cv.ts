/**
 * Structured CV data rendered on /about. Keep this in sync with the PDF at
 * public/cv/ — the HTML version is for skimming and search engines, the PDF
 * is what recruiters download and forward. PLACEHOLDER content — replace
 * before launch.
 */

export interface CvItem {
  /** e.g. degree + institution, or role + company. */
  heading: string;
  /** e.g. "2024 — present". */
  period: string;
  /** Optional supporting lines (coursework, responsibilities, results). */
  details?: string[];
}

export interface CvSection {
  title: string;
  items: CvItem[];
}

/** Short biographical paragraph(s) at the top of /about. */
export const bio: string[] = [
  "Placeholder bio. Two or three sentences: who you are, what you study or build, and what you're looking toward. Written in first person, plainly.",
];

export const cv: CvSection[] = [
  {
    title: "Education",
    items: [
      {
        heading: "Placeholder degree, Placeholder University",
        period: "2023 — 2027",
        details: ["Relevant coursework, honours, or thesis topic."],
      },
    ],
  },
  {
    title: "Experience",
    items: [
      {
        heading: "Placeholder role, Placeholder Organisation",
        period: "Summer 2025",
        details: [
          "What you did and what came of it, in one or two concrete lines.",
        ],
      },
    ],
  },
  {
    title: "Skills",
    items: [
      {
        heading: "Languages & tools",
        period: "",
        details: ["Placeholder: TypeScript, Python, etc."],
      },
    ],
  },
];
