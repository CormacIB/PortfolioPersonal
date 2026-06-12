import type { ReactNode } from "react";

/** Title block at the top of every page: heading plus optional lede line. */
export function PageHeader({
  title,
  lede,
}: {
  title: string;
  lede?: ReactNode;
}) {
  return (
    <div className="mb-10">
      <h1 className="text-display font-semibold tracking-tight text-balance">
        {title}
      </h1>
      {lede && <p className="mt-3 text-body text-faint">{lede}</p>}
    </div>
  );
}

/** Body prose: an array of paragraph strings, comfortably spaced. */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-5 text-body">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/** Secondary metadata line: dates, venues, stacks. */
export function Meta({ children }: { children: ReactNode }) {
  return <p className="font-sans text-meta text-faint">{children}</p>;
}

/** An inline text link in the accent color. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="font-sans text-meta text-accent underline decoration-accent-soft underline-offset-4 transition-colors hover:text-accent-hover"
    >
      {children}
    </a>
  );
}
