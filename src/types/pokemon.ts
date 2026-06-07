/**
 * Domain + PokeAPI types.
 *
 * We keep two layers:
 *  - `Raw*` types mirror the PokeAPI JSON shape (only the fields we use).
 *  - The clean domain models (`Pokemon`, `EvolutionNode`, ...) are what the UI consumes.
 *
 * Mapping from raw → domain happens in `src/services/pokeapi.ts`.
 */

export type PokemonTypeName =
  | "normal" | "fire" | "water" | "electric" | "grass" | "ice"
  | "fighting" | "poison" | "ground" | "flying" | "psychic" | "bug"
  | "rock" | "ghost" | "dragon" | "dark" | "steel" | "fairy";

export type StatKey = "hp" | "attack" | "defense" | "special-attack" | "special-defense" | "speed";

export interface NamedAPIResource {
  name: string;
  url: string;
}

/* ------------------------------------------------------------------ *
 * Raw PokeAPI shapes (subset)
 * ------------------------------------------------------------------ */

export interface RawPokemon {
  id: number;
  name: string;
  height: number; // decimetres
  weight: number; // hectograms
  base_experience: number | null;
  types: { slot: number; type: NamedAPIResource }[];
  abilities: { ability: NamedAPIResource; is_hidden: boolean; slot: number }[];
  stats: { base_stat: number; effort: number; stat: NamedAPIResource }[];
  sprites: {
    front_default: string | null;
    front_shiny: string | null;
    other?: {
      "official-artwork"?: { front_default: string | null; front_shiny: string | null };
      home?: { front_default: string | null; front_shiny: string | null };
      showdown?: { front_default: string | null; back_default: string | null };
    };
  };
  cries?: { latest: string | null; legacy: string | null };
}

export interface RawSpecies {
  id: number;
  name: string;
  order: number;
  gender_rate: number;
  capture_rate: number;
  base_happiness: number;
  is_legendary: boolean;
  is_mythical: boolean;
  is_baby: boolean;
  habitat: NamedAPIResource | null;
  color: NamedAPIResource | null;
  shape: NamedAPIResource | null;
  generation: NamedAPIResource;
  evolution_chain: { url: string } | null;
  flavor_text_entries: {
    flavor_text: string;
    language: NamedAPIResource;
    version: NamedAPIResource;
  }[];
  genera: { genus: string; language: NamedAPIResource }[];
  varieties: { is_default: boolean; pokemon: NamedAPIResource }[];
}

export interface RawEvolutionChain {
  id: number;
  chain: RawChainLink;
}

export interface RawChainLink {
  is_baby: boolean;
  species: NamedAPIResource;
  evolution_details: RawEvolutionDetail[];
  evolves_to: RawChainLink[];
}

export interface RawEvolutionDetail {
  min_level: number | null;
  item: NamedAPIResource | null;
  trigger: NamedAPIResource | null;
  min_happiness: number | null;
  time_of_day: string;
  known_move: NamedAPIResource | null;
  location: NamedAPIResource | null;
  held_item: NamedAPIResource | null;
}

/* ------------------------------------------------------------------ *
 * Clean domain models
 * ------------------------------------------------------------------ */

export interface PokemonStat {
  key: StatKey;
  label: string;
  value: number;
}

export interface PokemonAbility {
  name: string;
  label: string;
  isHidden: boolean;
}

export interface Pokemon {
  id: number;
  name: string;
  /** Title-cased, formatted display name. */
  displayName: string;
  /** Padded dex string, e.g. "#0025". */
  dex: string;
  types: PokemonTypeName[];
  height: number; // metres
  weight: number; // kilograms
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  statTotal: number;
  sprite: string | null;
  artwork: string | null;
  shinyArtwork: string | null;
  animatedSprite: string | null;
  cry: string | null;
}

export interface PokemonDetail extends Pokemon {
  genus: string;
  flavorText: string;
  generation: string;
  generationLabel: string;
  region: string;
  color: string | null;
  isLegendary: boolean;
  isMythical: boolean;
  captureRate: number;
  baseHappiness: number;
  genderRate: number; // -1 genderless, else female chance in eighths
  evolutionChainUrl: string | null;
}

export interface EvolutionNode {
  id: number;
  name: string;
  displayName: string;
  artwork: string | null;
  trigger: string | null;
}

/** Flattened evolution stages: each array is a "column" in the chain UI. */
export type EvolutionChain = EvolutionNode[][];

/* ------------------------------------------------------------------ *
 * Catalog / list
 * ------------------------------------------------------------------ */

export interface PokemonListEntry {
  id: number;
  name: string;
  displayName: string;
  dex: string;
}

export type ModelKind = "regular" | "shiny";

export interface ResolvedModel {
  kind: "glb" | "sprite";
  url: string;
}
