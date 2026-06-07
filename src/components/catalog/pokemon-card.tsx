"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePokemon } from "@/hooks/use-pokemon";
import { officialArtwork } from "@/services/pokeapi";
import { TypeBadge } from "@/components/ui/type-badge";
import { TYPE_COLORS } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";
import type { Pokemon, PokemonListEntry } from "@/types/pokemon";
import { cn } from "@/lib/utils";

interface PokemonCardProps {
  entry: PokemonListEntry;
  preloaded?: Pokemon;
}

export function PokemonCard({ entry, preloaded }: PokemonCardProps) {
  const query = usePokemon(preloaded ? null : entry.id);
  const pokemon = preloaded ?? query.data;
  const accent = pokemon ? TYPE_COLORS[pokemon.types[0]]?.glow ?? "139,92,246" : "139,92,246";

  return (
    <Link href={`/pokemon/${entry.id}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-3xl">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={cn(
          "group relative h-full overflow-hidden rounded-3xl glass p-4 shadow-premium transition-shadow",
          "hover:shadow-[0_30px_70px_-25px_rgba(var(--accent),0.55)]",
        )}
        style={{ ["--accent" as string]: accent }}
      >
        {/* glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
          style={{ background: `rgba(${accent},0.6)` }}
        />

        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-soft">{entry.dex}</span>
          {pokemon?.statTotal ? (
            <span className="rounded-full bg-white/8 px-2 py-0.5 font-mono text-[10px] text-soft">
              BST {pokemon.statTotal}
            </span>
          ) : null}
        </div>

        <div className="relative grid aspect-square place-items-center">
          <div
            aria-hidden
            className="absolute inset-4 rounded-full opacity-50 blur-2xl transition-transform duration-500 group-hover:scale-110"
            style={{ background: `radial-gradient(circle, rgba(${accent},0.35), transparent 70%)` }}
          />
          <img
            src={officialArtwork(entry.id)}
            alt={entry.displayName}
            loading="lazy"
            className="relative z-10 h-full w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <h3 className="mt-1 truncate text-center text-base font-semibold">{entry.displayName}</h3>

        <div className="mt-2 flex min-h-[28px] items-center justify-center gap-1.5">
          {pokemon ? (
            pokemon.types.map((t) => <TypeBadge key={t} type={t} size="sm" />)
          ) : (
            <Skeleton className="h-6 w-32 rounded-full" />
          )}
        </div>
      </motion.article>
    </Link>
  );
}

export function PokemonCardSkeleton() {
  return (
    <div className="h-full rounded-3xl glass p-4">
      <div className="mb-2 flex items-center justify-between">
        <Skeleton className="h-3 w-10" />
        <Skeleton className="h-3 w-12" />
      </div>
      <Skeleton className="aspect-square w-full rounded-2xl" />
      <Skeleton className="mx-auto mt-3 h-4 w-24" />
      <Skeleton className="mx-auto mt-2 h-6 w-28 rounded-full" />
    </div>
  );
}
