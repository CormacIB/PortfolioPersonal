import Link from "next/link";
import { entryPath } from "@/content/registry";
import type { Entry } from "@/content/types";
import { formatDate } from "@/lib/format";

/** The metadata line under a list item's title, varying by content type. */
function entryMeta(entry: Entry): string {
  switch (entry.kind) {
    case "paper":
      return `${entry.venue} · ${formatDate(entry.date)}`;
    default:
      return formatDate(entry.date);
  }
}

/**
 * Shared list template: renders any set of entries as a quiet vertical list.
 * Used by the home page (selected work) and every section index. Knows
 * nothing about routing beyond asking the registry for each entry's path.
 */
export function EntryList({ entries }: { entries: Entry[] }) {
  if (entries.length === 0) {
    return <p className="text-body text-faint">More to come.</p>;
  }
  return (
    <ul className="divide-y divide-rule">
      {entries.map((entry) => (
        <li key={`${entry.kind}-${entry.slug}`} className="py-6">
          <Link href={entryPath(entry)} className="group block">
            <h2 className="text-title font-semibold group-hover:text-accent transition-colors">
              {entry.title}
            </h2>
            <p className="mt-1 font-sans text-meta text-faint">
              {entryMeta(entry)}
            </p>
            <p className="mt-2 text-body">{entry.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
