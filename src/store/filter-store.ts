import { create } from "zustand";
import type { PokemonTypeName } from "@/types/pokemon";

export type SortKey = "dex-asc" | "dex-desc" | "name-asc" | "name-desc" | "stat-desc";

export interface FilterState {
  search: string;
  types: PokemonTypeName[];
  generation: number | null; // generation id, also implies region
  ability: string | null;
  minStatTotal: number;
  minHeight: number; // metres
  minWeight: number; // kilograms
  sort: SortKey;

  setSearch: (v: string) => void;
  toggleType: (t: PokemonTypeName) => void;
  setGeneration: (g: number | null) => void;
  setAbility: (a: string | null) => void;
  setMinStatTotal: (v: number) => void;
  setMinHeight: (v: number) => void;
  setMinWeight: (v: number) => void;
  setSort: (s: SortKey) => void;
  reset: () => void;
  activeCount: () => number;
}

const initial = {
  search: "",
  types: [] as PokemonTypeName[],
  generation: null as number | null,
  ability: null as string | null,
  minStatTotal: 0,
  minHeight: 0,
  minWeight: 0,
  sort: "dex-asc" as SortKey,
};

export const useFilterStore = create<FilterState>((set, get) => ({
  ...initial,
  setSearch: (search) => set({ search }),
  toggleType: (t) =>
    set((s) => ({
      types: s.types.includes(t) ? s.types.filter((x) => x !== t) : [...s.types, t],
    })),
  setGeneration: (generation) => set({ generation }),
  setAbility: (ability) => set({ ability }),
  setMinStatTotal: (minStatTotal) => set({ minStatTotal }),
  setMinHeight: (minHeight) => set({ minHeight }),
  setMinWeight: (minWeight) => set({ minWeight }),
  setSort: (sort) => set({ sort }),
  reset: () => set({ ...initial }),
  activeCount: () => {
    const s = get();
    let n = 0;
    if (s.types.length) n += s.types.length;
    if (s.generation !== null) n += 1;
    if (s.ability) n += 1;
    if (s.minStatTotal > 0) n += 1;
    if (s.minHeight > 0) n += 1;
    if (s.minWeight > 0) n += 1;
    return n;
  },
}));
