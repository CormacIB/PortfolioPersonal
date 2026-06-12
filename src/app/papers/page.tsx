import type { Metadata } from "next";
import { EntryList } from "@/components/EntryList";
import { PageHeader } from "@/components/Typography";
import { allPapers } from "@/content/registry";

export const metadata: Metadata = {
  title: "Papers",
  description: "Papers and technical write-ups, with abstracts and PDFs.",
};

export default function PapersPage() {
  return (
    <>
      <PageHeader title="Papers" />
      <EntryList entries={allPapers} />
    </>
  );
}
