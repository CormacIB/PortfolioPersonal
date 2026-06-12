/**
 * Site-wide identity and metadata. The domain is used as metadataBase for
 * absolute Open Graph URLs — update it once the real domain is purchased.
 */
export const site = {
  name: "Cormac Billick",
  /** Short positioning line, used on the home page and in default metadata. */
  tagline:
    "Placeholder tagline: one sentence on who you are and what you work on.",
  url: "https://cormacbillick.com",
  email: "cibillick@gmail.com",
  github: "https://github.com/CormacIB",
  /** Path to the downloadable resume under /public. */
  cvPdf: "/cv/cormac-billick-cv.pdf",
} as const;

/**
 * Curated "selected work" for the home page, in display order. This is a
 * deliberate editorial choice, not an automatic listing — re-weight it as the
 * audience shifts (academic now, recruiters later) without touching anything
 * else. Slugs are resolved by the registry; an unknown slug fails the build.
 */
export const selectedWork: { kind: "project" | "paper" | "note"; slug: string }[] = [
  { kind: "paper", slug: "placeholder-paper" },
  { kind: "project", slug: "placeholder-project-one" },
];
