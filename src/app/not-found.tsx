import Link from "next/link";
import { PageHeader } from "@/components/Typography";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lede="There's nothing at this URL." />
      <p className="text-body">
        <Link
          href="/"
          className="text-accent underline decoration-accent-soft underline-offset-4 hover:text-accent-hover"
        >
          Back to the home page
        </Link>
      </p>
    </>
  );
}
