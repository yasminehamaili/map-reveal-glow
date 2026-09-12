import { createFileRoute } from "@tanstack/react-router";

import { HallOfAlchemy } from "@/components/HallOfAlchemy";

const PAGE_URL = "https://map-reveal-glow.lovable.app/hall-of-alchemy";

export const Route = createFileRoute("/hall-of-alchemy")({
  head: () => ({
    meta: [
      { title: "The Hall of Alchemy — Yasmine Hamaili" },
      {
        name: "description",
        content: "Browse Yasmine Hamaili's skill cards framed inside the Hall of Alchemy.",
      },
      { property: "og:title", content: "The Hall of Alchemy — Yasmine Hamaili" },
      {
        property: "og:description",
        content: "Browse Yasmine Hamaili's skill cards framed inside the Hall of Alchemy.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: HallOfAlchemy,
});
