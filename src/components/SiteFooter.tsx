import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-measure items-baseline justify-between px-6 py-8 font-sans text-meta text-faint">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="flex gap-5">
          <a href={site.github} className="hover:text-accent">
            GitHub
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-accent">
            Email
          </a>
        </span>
      </div>
    </footer>
  );
}
