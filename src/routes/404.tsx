import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/NotFound";

// Prerendered to 404.html, which static hosts show for unknown addresses.
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [{ title: "Page Not Found – DRMC Youth Club" }, { name: "robots", content: "noindex" }],
  }),
  // keeps the prerendered HTML identical to what an unknown address renders in the browser
  wrapInSuspense: false,
  component: NotFound,
});
