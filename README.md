# cormacbillick.com

Personal portfolio: a long-lived, fully static record of projects, papers, and
notes. Next.js (App Router, static export) + Tailwind, deployed on Vercel.

## Adding content (the only routine task)

All content lives in [src/content/](src/content/). Adding an item is one typed
data edit — TypeScript and the build validate it, so a malformed entry fails
the build instead of shipping.

- **Project** → add an object to [src/content/projects.ts](src/content/projects.ts)
- **Paper** → drop the PDF in `public/papers/`, add an entry to
  [src/content/papers.ts](src/content/papers.ts) pointing at it
- **Note** → add an object to [src/content/notes.ts](src/content/notes.ts)
- **Home page curation** → edit `selectedWork` in
  [src/content/site.ts](src/content/site.ts) (order matters; unknown slugs fail the build)
- **CV** → edit [src/content/cv.ts](src/content/cv.ts) and replace
  `public/cv/cormac-billick-cv.pdf` with the freshly exported PDF

Slugs are permanent URLs — never change one after publishing.

### Flagship escape hatch

A project that outgrows the shared template can set `bespokePath` in its
registry entry and get a hand-built page under `src/app` at that path. Lists
will link to the bespoke route and the shared detail page won't be generated.

## Design tokens

The visual language (fonts, palette, type scale) is defined once in the
`@theme` block of [src/app/globals.css](src/app/globals.css). Style against
token names (`text-ink`, `text-accent`, `text-body`, …), never raw values.

## Development

```sh
npm run dev     # local dev server
npm run build   # static export to out/ — this is the validation gate
```

Deploys are `git push` once the repo is connected to Vercel (no config needed;
`output: "export"` is set in next.config.ts).

## Launch checklist

- [ ] Replace all PLACEHOLDER content (`grep -ri placeholder src/ public/`)
- [ ] Purchase the domain and update `site.url` in src/content/site.ts
- [ ] Connect repo to Vercel, add the domain, enable Vercel Analytics
- [ ] Export the real CV to `public/cv/cormac-billick-cv.pdf`
