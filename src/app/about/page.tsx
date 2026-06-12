import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/Typography";
import { bio, cv } from "@/content/cv";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "About, with a full CV and downloadable resume.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" />
      <Prose paragraphs={bio} />

      <p className="mt-8">
        <a
          href={site.cvPdf}
          className="inline-block rounded-sm border border-accent px-4 py-2 font-sans text-meta font-medium text-accent transition-colors hover:bg-accent hover:text-paper"
        >
          Download resume (PDF)
        </a>
      </p>

      <div className="mt-12 space-y-10">
        {cv.map((section) => (
          <section key={section.title}>
            <h2 className="mb-4 border-b border-rule pb-2 font-sans text-meta font-semibold uppercase tracking-wide text-faint">
              {section.title}
            </h2>
            <div className="space-y-6">
              {section.items.map((item) => (
                <div key={item.heading}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-body font-semibold">{item.heading}</h3>
                    {item.period && (
                      <span className="shrink-0 font-sans text-meta text-faint">
                        {item.period}
                      </span>
                    )}
                  </div>
                  {item.details && (
                    <ul className="mt-1 space-y-1 text-body text-faint">
                      {item.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
