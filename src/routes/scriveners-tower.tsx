import { createFileRoute } from "@tanstack/react-router";

import { ScrivenersTower } from "@/components/ScrivenersTower";

const PAGE_URL = "https://map-reveal-glow.lovable.app/scriveners-tower";

export const Route = createFileRoute("/scriveners-tower")({
  head: () => ({
    meta: [
      { title: "The Scrivener's Tower — Yasmine Hamaili" },
      {
        name: "description",
        content: "Open a sealed parchment letter inside Yasmine Hamaili's Scrivener's Tower.",
      },
      { property: "og:title", content: "The Scrivener's Tower — Yasmine Hamaili" },
      {
        property: "og:description",
        content: "Open a sealed parchment letter inside Yasmine Hamaili's Scrivener's Tower.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: ScrivenersTower,
});