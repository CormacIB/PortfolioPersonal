import type { Metadata } from "next";
import { EntryList } from "@/components/EntryList";
import { PageHeader } from "@/components/Typography";
import { allProjects } from "@/content/registry";

export const metadata: Metadata = {
  title: "Projects",
  description: "Code projects, each with a write-up and a link to source.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />
      <EntryList entries={allProjects} />
    </>
  );
}
