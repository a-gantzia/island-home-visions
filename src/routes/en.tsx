import { createFileRoute } from "@tanstack/react-router";

import { SitePage } from "@/components/SitePage";
import { pageHead } from "@/lib/seo";

// The English page lives at /en/.
export const Route = createFileRoute("/en")({
  head: () => pageHead("en"),
  component: () => <SitePage language="en" />,
});
