import { createFileRoute } from "@tanstack/react-router";

import { SitePage } from "@/components/SitePage";
import { pageHead } from "@/lib/seo";

// Greek is the main page at the site root.
export const Route = createFileRoute("/")({
  head: () => pageHead("el"),
  component: () => <SitePage language="el" />,
});
