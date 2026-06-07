"use client";

import { motion } from "framer-motion";
import { Info, Loader2 } from "lucide-react";
import { useFilteredPokemon } from "@/hooks/use-filtered-pokemon";
import { FiltersPanel } from "@/components/catalog/filters-panel";
import { CatalogGrid } from "@/components/catalog/catalog-grid";

export function ExploreView() {
  const { entries, enriched, isLoading, isEnriching, needsRefine, total } = useFilteredPokemon();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-6">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-7 text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Explore the <span className="animated-gradient-text">Pokédex</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-soft">
          Browse 1000+ Pokémon. Filter by type, generation, region, ability and base stats — then open any of
          them in interactive 3D.
        </p>
      </motion.header>

      <div className="sticky top-20 z-30 mb-6">
        <FiltersPanel total={total} />
      </div>

      {(isEnriching || needsRefine) && (
        <div className="mb-5 flex items-center gap-2.5 rounded-2xl glass px-4 py-3 text-sm">
          {isEnriching ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
              <span className="text-soft">Loading detailed stats to apply your filters…</span>
            </>
          ) : (
            <>
              <Info className="h-4 w-4 text-amber-400" />
              <span className="text-soft">
                Base-stat &amp; size filters apply best within a generation or type — narrow your selection to
                enable them across {total}+ results.
              </span>
            </>
          )}
        </div>
      )}

      <CatalogGrid entries={entries} enriched={enriched} loading={isLoading} />
    </div>
  );
}
