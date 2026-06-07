import Link from "next/link";
import { Linkedin, Sparkles } from "lucide-react";
import { CREDITS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-600 to-sky-500">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <span className="font-semibold">
              Pokémon<span className="text-gradient"> Viewer</span>
            </span>
          </div>

          <p className="text-center text-sm text-soft">
            Developed by{" "}
            <a
              href={CREDITS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] underline decoration-violet-400/50 underline-offset-4 transition-colors hover:text-violet-400"
            >
              {CREDITS.author}
              <Linkedin className="h-3.5 w-3.5" />
            </a>
          </p>

          <div className="flex items-center gap-4 text-sm text-soft">
            <Link href="/explore" className="transition-colors hover:text-[var(--fg)]">
              Explore
            </Link>
            <a
              href="https://pokeapi.co"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--fg)]"
            >
              Data: PokeAPI
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-soft/70">
          Pokémon and Pokémon character names are trademarks of Nintendo. This is a non-commercial fan project. 3D
          models via the community Pokémon-3D-API.
        </p>
      </div>
    </footer>
  );
}
