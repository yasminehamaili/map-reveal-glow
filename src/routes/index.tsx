import { createFileRoute } from "@tanstack/react-router";
import { MapReveal } from "@/components/MapReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Map Reveal" },
      { name: "description", content: "A looping parchment map reveal." },
      { property: "og:title", content: "Map Reveal" },
      { property: "og:description", content: "A looping parchment map reveal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <MapReveal />
    </div>
  );
}
