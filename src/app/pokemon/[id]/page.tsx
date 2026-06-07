import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPokemonDetail } from "@/services/pokeapi";
import { TYPE_COLORS } from "@/lib/constants";
import { TypeBadge } from "@/components/ui/type-badge";
import { ViewerMount } from "@/components/viewer/viewer-mount";
import { StatsPanel } from "@/components/detail/stats-panel";
import { InfoPanel } from "@/components/detail/info-panel";
import { EvolutionChain } from "@/components/detail/evolution-chain";
import { DexNav } from "@/components/detail/dex-nav";
import type { PokemonDetail } from "@/types/pokemon";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function load(id: string): Promise<PokemonDetail | null> {
  try {
    return await getPokemonDetail(id.toLowerCase());
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const p = await load(id);
  if (!p) return { title: "Pokémon not found" };
  const desc = p.flavorText || `View ${p.displayName} (${p.dex}) in interactive 3D — stats, abilities and evolutions.`;
  return {
    title: `${p.displayName} ${p.dex}`,
    description: desc,
    openGraph: {
      title: `${p.displayName} · Pokémon Viewer`,
      description: desc,
      images: p.artwork ? [{ url: p.artwork, width: 512, height: 512, alt: p.displayName }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.displayName} ${p.dex}`,
      description: desc,
      images: p.artwork ? [p.artwork] : undefined,
    },
  };
}

export default async function PokemonPage({ params }: PageProps) {
  const { id } = await params;
  const pokemon = await load(id);
  if (!pokemon) notFound();

  const accent = TYPE_COLORS[pokemon.types[0]]?.glow ?? "139,92,246";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-6">
      {/* top bar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium transition-transform hover:scale-[1.02]"
        >
          <ArrowLeft className="h-4 w-4" /> Pokédex
        </Link>
        <DexNav id={pokemon.id} />
      </div>

      {/* header */}
      <header className="mb-6">
        <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
          <span className="font-mono text-xl font-semibold text-soft">{pokemon.dex}</span>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{pokemon.displayName}</h1>
          <div className="flex gap-2 pb-1.5">
            {pokemon.types.map((t) => (
              <TypeBadge key={t} type={t} size="lg" />
            ))}
          </div>
        </div>
      </header>

      {/* main grid */}
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ViewerMount id={pokemon.id} accent={accent} className="h-[58vh] min-h-[420px] w-full" />
        </div>
        <InfoPanel pokemon={pokemon} />
      </div>

      {/* stats + evolutions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <StatsPanel stats={pokemon.stats} total={pokemon.statTotal} />
        <EvolutionChain url={pokemon.evolutionChainUrl} currentId={pokemon.id} />
      </div>
    </div>
  );
}
