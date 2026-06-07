import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="animated-gradient-text text-8xl font-black">404</p>
      <h1 className="mt-2 text-2xl font-bold">This Pokémon got away</h1>
      <p className="mt-2 text-soft">The page or Pokémon you’re looking for doesn’t exist in this Pokédex.</p>
      <div className="mt-7 flex gap-3">
        <Link href="/">
          <Button variant="glass">
            <Home className="h-4 w-4" /> Home
          </Button>
        </Link>
        <Link href="/explore">
          <Button>
            <Search className="h-4 w-4" /> Explore Pokédex
          </Button>
        </Link>
      </div>
    </div>
  );
}
