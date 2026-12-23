import { createFileRoute } from "@tanstack/react-router";

import { OwlPost } from "@/components/OwlPost";

export const Route = createFileRoute("/owl-post")({
  head: () => ({ meta: [{ title: "The Owl Post Office — Yasmine Hamaili" }] }),
  component: OwlPost,
});
