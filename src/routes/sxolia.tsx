import { createFileRoute } from "@tanstack/react-router";

import { FeedbackLayer } from "@/components/FeedbackLayer";
import { SitePage } from "@/components/SitePage";

// A private copy of the Greek page for family feedback. Not linked or listed.
export const Route = createFileRoute("/sxolia")({
  head: () => ({
    meta: [{ title: "Σχόλια | Κατοικιά" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: () => (
    <>
      <SitePage language="el" />
      <FeedbackLayer />
    </>
  ),
});
