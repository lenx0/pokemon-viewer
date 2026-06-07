import type { Metadata } from "next";
import { ExploreView } from "@/components/catalog/explore-view";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "Browse the complete Pokédex. Filter 1000+ Pokémon by type, generation, region, ability and base stats, and open any one in interactive 3D.",
  openGraph: {
    title: "Explore the Pokédex · Pokémon Viewer",
    description: "Filter 1000+ Pokémon by type, generation, region, ability and base stats.",
  },
};

export default function ExplorePage() {
  return <ExploreView />;
}
