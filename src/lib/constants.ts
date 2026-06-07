import type { PokemonTypeName, StatKey } from "@/types/pokemon";

export const POKEAPI_BASE = "https://pokeapi.co/api/v2";

/** jsDelivr CDN mirror of the Pokemon-3D-api/assets GLB repository (CORS-enabled, model/gltf-binary). */
export const MODEL_CDN = "https://cdn.jsdelivr.net/gh/Pokemon-3D-api/assets@main/models/opt";

/** Highest national dex id we attempt to load (the model repo covers 1..~1025). */
export const MAX_DEX = 1025;

/** Brand color per Pokémon type — used for badges, glows and gradients. */
export const TYPE_COLORS: Record<PokemonTypeName, { from: string; to: string; text: string; glow: string }> = {
  normal:   { from: "#A8A77A", to: "#C6C6A7", text: "#3a3a25", glow: "168,167,122" },
  fire:     { from: "#FF7B2E", to: "#FFB347", text: "#ffffff", glow: "255,123,46" },
  water:    { from: "#3692FF", to: "#5FC1FF", text: "#ffffff", glow: "54,146,255" },
  electric: { from: "#F7D02C", to: "#FBE36B", text: "#3a3200", glow: "247,208,44" },
  grass:    { from: "#39C160", to: "#7AE582", text: "#06310f", glow: "57,193,96" },
  ice:      { from: "#7BE0E6", to: "#A6F0F4", text: "#053a3d", glow: "123,224,230" },
  fighting: { from: "#E0364A", to: "#FF6B6B", text: "#ffffff", glow: "224,54,74" },
  poison:   { from: "#A33EA1", to: "#CB6FCB", text: "#ffffff", glow: "163,62,161" },
  ground:   { from: "#E2BF65", to: "#EFD8A1", text: "#3a2e08", glow: "226,191,101" },
  flying:   { from: "#8FA4FF", to: "#B6C5FF", text: "#0e1a4a", glow: "143,164,255" },
  psychic:  { from: "#FF5896", to: "#FF8FB8", text: "#ffffff", glow: "255,88,150" },
  bug:      { from: "#A6B91A", to: "#C9DB4B", text: "#1d2104", glow: "166,185,26" },
  rock:     { from: "#B6A136", to: "#D4C36B", text: "#241f06", glow: "182,161,54" },
  ghost:    { from: "#735797", to: "#9A7FC0", text: "#ffffff", glow: "115,87,151" },
  dragon:   { from: "#6F4CFF", to: "#9A7BFF", text: "#ffffff", glow: "111,76,255" },
  dark:     { from: "#5A5366", to: "#7C7488", text: "#ffffff", glow: "90,83,102" },
  steel:    { from: "#7E9AB0", to: "#A8C0D0", text: "#0d2530", glow: "126,154,176" },
  fairy:    { from: "#FF74C8", to: "#FFA8DD", text: "#3a0a28", glow: "255,116,200" },
};

export const ALL_TYPES = Object.keys(TYPE_COLORS) as PokemonTypeName[];

export interface GenerationMeta {
  id: number;
  key: string;        // PokeAPI generation slug
  label: string;      // "Generation I"
  region: string;     // region slug
  regionLabel: string;
  range: [number, number];
}

export const GENERATIONS: GenerationMeta[] = [
  { id: 1, key: "generation-i",    label: "Generation I",    region: "kanto",  regionLabel: "Kanto",  range: [1, 151] },
  { id: 2, key: "generation-ii",   label: "Generation II",   region: "johto",  regionLabel: "Johto",  range: [152, 251] },
  { id: 3, key: "generation-iii",  label: "Generation III",  region: "hoenn",  regionLabel: "Hoenn",  range: [252, 386] },
  { id: 4, key: "generation-iv",   label: "Generation IV",   region: "sinnoh", regionLabel: "Sinnoh", range: [387, 493] },
  { id: 5, key: "generation-v",    label: "Generation V",    region: "unova",  regionLabel: "Unova",  range: [494, 649] },
  { id: 6, key: "generation-vi",   label: "Generation VI",   region: "kalos",  regionLabel: "Kalos",  range: [650, 721] },
  { id: 7, key: "generation-vii",  label: "Generation VII",  region: "alola",  regionLabel: "Alola",  range: [722, 809] },
  { id: 8, key: "generation-viii", label: "Generation VIII", region: "galar",  regionLabel: "Galar",  range: [810, 905] },
  { id: 9, key: "generation-ix",   label: "Generation IX",   region: "paldea", regionLabel: "Paldea", range: [906, 1025] },
];

export const REGIONS = GENERATIONS.map((g) => ({ key: g.region, label: g.regionLabel, gen: g.id, range: g.range }));

export function generationForId(id: number): GenerationMeta | undefined {
  return GENERATIONS.find((g) => id >= g.range[0] && id <= g.range[1]);
}

export const STAT_ORDER: StatKey[] = ["hp", "attack", "defense", "special-attack", "special-defense", "speed"];

export const STAT_MAX = 255; // theoretical single-stat max for the bar scale

export const CREDITS = {
  author: "Thiago Beraldo",
  linkedin: "https://www.linkedin.com/in/thiagoberaldo06/",
} as const;

/** A few crowd-pleasers used on the landing hero rotation. */
export const HERO_FEATURED = [25, 6, 150, 448, 658, 282, 445, 384, 700, 887];
