import { EntryList } from "@/components/EntryList";
import { getSelectedWork } from "@/content/registry";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="mb-14">
        <h1 className="text-display font-semibold tracking-tight">
          {site.name}
        </h1>
        <p className="mt-4 text-body text-faint">{site.tagline}</p>
      </section>
      <section>
        <h2 className="mb-2 font-sans text-meta font-semibold uppercase tracking-wide text-faint">
          Selected work
        </h2>
        <EntryList entries={getSelectedWork()} />
      </section>
    </>
  );
}
