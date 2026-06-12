import type { Metadata } from "next";
import { EntryList } from "@/components/EntryList";
import { PageHeader } from "@/components/Typography";
import { allNotes } from "@/content/registry";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short technical notes and observations.",
};

export default function NotesPage() {
  return (
    <>
      <PageHeader title="Notes" />
      <EntryList entries={allNotes} />
    </>
  );
}
