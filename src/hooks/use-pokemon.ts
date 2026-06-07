"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getAbilityIndex,
  getEvolutionChain,
  getIdsByAbility,
  getIdsByType,
  getPokemon,
  getPokemonDetail,
  getPokemonIndex,
} from "@/services/pokeapi";

export const queryKeys = {
  index: ["pokemon-index"] as const,
  pokemon: (id: number | string) => ["pokemon", id] as const,
  detail: (id: number | string) => ["pokemon-detail", id] as const,
  evolution: (url: string) => ["evolution", url] as const,
  typeIds: (type: string) => ["type-ids", type] as const,
  abilityIds: (ability: string) => ["ability-ids", ability] as const,
  abilities: ["abilities"] as const,
};

export function usePokemonIndex() {
  return useQuery({ queryKey: queryKeys.index, queryFn: () => getPokemonIndex(), staleTime: Infinity });
}

export function usePokemon(idOrName: number | string | null) {
  return useQuery({
    queryKey: queryKeys.pokemon(idOrName ?? ""),
    queryFn: () => getPokemon(idOrName!),
    enabled: idOrName !== null && idOrName !== "",
  });
}

export function usePokemonDetail(idOrName: number | string | null) {
  return useQuery({
    queryKey: queryKeys.detail(idOrName ?? ""),
    queryFn: () => getPokemonDetail(idOrName!),
    enabled: idOrName !== null && idOrName !== "",
  });
}

export function useEvolutionChain(url: string | null) {
  return useQuery({
    queryKey: queryKeys.evolution(url ?? ""),
    queryFn: () => getEvolutionChain(url!),
    enabled: !!url,
  });
}

export function useTypeIds(type: string | null) {
  return useQuery({
    queryKey: queryKeys.typeIds(type ?? ""),
    queryFn: () => getIdsByType(type!),
    enabled: !!type,
    staleTime: Infinity,
  });
}

export function useAbilityIds(ability: string | null) {
  return useQuery({
    queryKey: queryKeys.abilityIds(ability ?? ""),
    queryFn: () => getIdsByAbility(ability!),
    enabled: !!ability,
    staleTime: Infinity,
  });
}

export function useAbilityIndex() {
  return useQuery({ queryKey: queryKeys.abilities, queryFn: getAbilityIndex, staleTime: Infinity });
}
