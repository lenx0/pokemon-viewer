"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { GENERATIONS } from "@/lib/constants";
import { getPokemon } from "@/services/pokeapi";
import type { Pokemon, PokemonListEntry } from "@/types/pokemon";
import { useFilterStore } from "@/store/filter-store";
import { usePokemonIndex, useTypeIds, useAbilityIds } from "@/hooks/use-pokemon";

/** Above this candidate count we don't auto-enrich for numeric filters. */
const ENRICH_LIMIT = 400;

async function fetchPool(ids: number[]): Promise<Pokemon[]> {
  const out: Pokemon[] = [];
  const concurrency = 12;
  let cursor = 0;
  async function worker() {
    while (cursor < ids.length) {
      const id = ids[cursor++];
      try {
        out.push(await getPokemon(id));
      } catch {
        /* skip broken ids */
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return out;
}

export interface FilteredResult {
  entries: PokemonListEntry[];
  enriched: Map<number, Pokemon>;
  isLoading: boolean;
  isEnriching: boolean;
  needsRefine: boolean;
  total: number;
}

export function useFilteredPokemon(): FilteredResult {
  const { search, types, generation, ability, minStatTotal, minHeight, minWeight, sort } = useFilterStore();

  const indexQ = usePokemonIndex();
  // Multi-type uses OR (union). We fetch each selected type's id set.
  const typeQ0 = useTypeIds(types[0] ?? null);
  const typeQ1 = useTypeIds(types[1] ?? null);
  const typeQ2 = useTypeIds(types[2] ?? null);
  const abilityQ = useAbilityIds(ability);

  const numericActive = minStatTotal > 0 || minHeight > 0 || minWeight > 0 || sort === "stat-desc";

  // --- Cheap filter stage: build the candidate entry list ----------------
  const { candidates, typesReady } = useMemo(() => {
    const all = indexQ.data ?? [];
    const typeSets = [typeQ0, typeQ1, typeQ2]
      .slice(0, types.length)
      .map((q) => q.data)
      .filter(Boolean) as number[][];
    const ready = types.length === 0 || typeSets.length === types.length;

    let list = all;

    // Search by name or dex number
    const term = search.trim().toLowerCase();
    if (term) {
      const asNum = term.replace(/^#/, "");
      list = list.filter(
        (e) => e.name.includes(term) || e.displayName.toLowerCase().includes(term) || String(e.id) === asNum || e.dex.includes(asNum),
      );
    }

    // Generation / region (range)
    if (generation !== null) {
      const gen = GENERATIONS.find((g) => g.id === generation);
      if (gen) list = list.filter((e) => e.id >= gen.range[0] && e.id <= gen.range[1]);
    }

    // Types — union of selected type id sets
    if (types.length && ready) {
      const allowed = new Set<number>(typeSets.flat());
      list = list.filter((e) => allowed.has(e.id));
    }

    // Ability
    if (ability && abilityQ.data) {
      const allowed = new Set(abilityQ.data);
      list = list.filter((e) => allowed.has(e.id));
    }

    return { candidates: list, typesReady: ready };
    // We intentionally depend on the resolved `.data` of each query, not the query objects themselves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [indexQ.data, typeQ0.data, typeQ1.data, typeQ2.data, abilityQ.data, types, search, generation, ability]);

  // --- Optional enrichment stage for numeric filters / stat sort ----------
  const needsRefine = numericActive && candidates.length > ENRICH_LIMIT;
  const enrichIds = numericActive && !needsRefine ? candidates.map((c) => c.id) : [];

  const enrichQ = useQuery({
    queryKey: ["enrich", enrichIds.length, enrichIds[0] ?? 0, enrichIds[enrichIds.length - 1] ?? 0, sort],
    queryFn: () => fetchPool(enrichIds),
    enabled: enrichIds.length > 0,
    staleTime: 1000 * 60 * 30,
  });

  const enriched = useMemo(() => {
    const map = new Map<number, Pokemon>();
    (enrichQ.data ?? []).forEach((p) => map.set(p.id, p));
    return map;
  }, [enrichQ.data]);

  // --- Final filter + sort -----------------------------------------------
  const entries = useMemo(() => {
    let list = candidates;

    if (numericActive && !needsRefine && enriched.size) {
      list = list.filter((e) => {
        const p = enriched.get(e.id);
        if (!p) return false;
        if (minStatTotal > 0 && p.statTotal < minStatTotal) return false;
        if (minHeight > 0 && p.height < minHeight) return false;
        if (minWeight > 0 && p.weight < minWeight) return false;
        return true;
      });
    }

    const sorted = [...list];
    switch (sort) {
      case "dex-asc": sorted.sort((a, b) => a.id - b.id); break;
      case "dex-desc": sorted.sort((a, b) => b.id - a.id); break;
      case "name-asc": sorted.sort((a, b) => a.displayName.localeCompare(b.displayName)); break;
      case "name-desc": sorted.sort((a, b) => b.displayName.localeCompare(a.displayName)); break;
      case "stat-desc":
        if (enriched.size) {
          sorted.sort((a, b) => (enriched.get(b.id)?.statTotal ?? 0) - (enriched.get(a.id)?.statTotal ?? 0));
        }
        break;
    }
    return sorted;
  }, [candidates, enriched, numericActive, needsRefine, minStatTotal, minHeight, minWeight, sort]);

  const typeLoading = types.length > 0 && !typesReady;
  const abilityLoading = !!ability && abilityQ.isLoading;

  return {
    entries,
    enriched,
    isLoading: indexQ.isLoading || typeLoading || abilityLoading,
    isEnriching: enrichQ.isLoading,
    needsRefine,
    total: entries.length,
  };
}
