import { POKEAPI_BASE } from "@/lib/constants";
import { formatDex, idFromUrl, statLabel, titleCase } from "@/lib/utils";
import { generationForId, GENERATIONS } from "@/lib/constants";
import type {
  EvolutionChain,
  EvolutionNode,
  Pokemon,
  PokemonDetail,
  PokemonListEntry,
  PokemonTypeName,
  RawChainLink,
  RawEvolutionChain,
  RawPokemon,
  RawSpecies,
  StatKey,
} from "@/types/pokemon";

/* ------------------------------------------------------------------ *
 * Low-level fetch with revalidation (works on server & client)
 * ------------------------------------------------------------------ */

async function api<T>(path: string, revalidate = 60 * 60 * 24): Promise<T> {
  const url = path.startsWith("http") ? path : `${POKEAPI_BASE}${path}`;
  const res = await fetch(url, {
    // Cache aggressively — Pokédex data is effectively immutable.
    next: { revalidate },
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`PokeAPI ${res.status} for ${url}`);
  return res.json() as Promise<T>;
}

export function officialArtwork(id: number, shiny = false): string {
  const variant = shiny ? "official-artwork/shiny" : "official-artwork";
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/${variant}/${id}.png`;
}

export function homeRender(id: number, shiny = false): string {
  const variant = shiny ? "home/shiny" : "home";
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/${variant}/${id}.png`;
}

export function showdownGif(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`;
}

/* ------------------------------------------------------------------ *
 * Mappers (raw -> domain)
 * ------------------------------------------------------------------ */

function mapPokemon(raw: RawPokemon): Pokemon {
  const stats = raw.stats.map((s) => ({
    key: s.stat.name as StatKey,
    label: statLabel(s.stat.name),
    value: s.base_stat,
  }));
  const other = raw.sprites.other;
  return {
    id: raw.id,
    name: raw.name,
    displayName: titleCase(raw.name),
    dex: formatDex(raw.id),
    types: raw.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name as PokemonTypeName),
    height: raw.height / 10,
    weight: raw.weight / 10,
    abilities: raw.abilities
      .sort((a, b) => a.slot - b.slot)
      .map((a) => ({ name: a.ability.name, label: titleCase(a.ability.name), isHidden: a.is_hidden })),
    stats,
    statTotal: stats.reduce((sum, s) => sum + s.value, 0),
    sprite: raw.sprites.front_default,
    artwork: other?.["official-artwork"]?.front_default ?? officialArtwork(raw.id),
    shinyArtwork: other?.["official-artwork"]?.front_shiny ?? officialArtwork(raw.id, true),
    animatedSprite: other?.showdown?.front_default ?? null,
    cry: raw.cries?.latest ?? null,
  };
}

function pickFlavor(species: RawSpecies): string {
  const en = species.flavor_text_entries.filter((e) => e.language.name === "en");
  const text = en[en.length - 1]?.flavor_text ?? en[0]?.flavor_text ?? "";
  return text.replace(/[\n\f\r]+/g, " ").trim();
}

function pickGenus(species: RawSpecies): string {
  return species.genera.find((g) => g.language.name === "en")?.genus ?? "Unknown Pokémon";
}

/* ------------------------------------------------------------------ *
 * Public service functions
 * ------------------------------------------------------------------ */

export async function getPokemon(idOrName: number | string): Promise<Pokemon> {
  const raw = await api<RawPokemon>(`/pokemon/${idOrName}`);
  return mapPokemon(raw);
}

export async function getPokemonDetail(idOrName: number | string): Promise<PokemonDetail> {
  const raw = await api<RawPokemon>(`/pokemon/${idOrName}`);
  const base = mapPokemon(raw);
  // Species lookup is keyed by the default species id; fall back gracefully.
  let species: RawSpecies | null = null;
  try {
    species = await api<RawSpecies>(`/pokemon-species/${raw.id}`);
  } catch {
    species = null;
  }
  const gen = generationForId(raw.id);
  const generationKey = species?.generation?.name ?? gen?.key ?? "";
  const genMeta = GENERATIONS.find((g) => g.key === generationKey) ?? gen;

  return {
    ...base,
    genus: species ? pickGenus(species) : "Pokémon",
    flavorText: species ? pickFlavor(species) : "",
    generation: generationKey,
    generationLabel: genMeta?.label ?? "Unknown",
    region: genMeta?.regionLabel ?? "Unknown",
    color: species?.color?.name ?? null,
    isLegendary: species?.is_legendary ?? false,
    isMythical: species?.is_mythical ?? false,
    captureRate: species?.capture_rate ?? 0,
    baseHappiness: species?.base_happiness ?? 0,
    genderRate: species?.gender_rate ?? -1,
    evolutionChainUrl: species?.evolution_chain?.url ?? null,
  };
}

/* ----------------------------- Evolutions ----------------------------- */

function flattenChain(root: RawChainLink): EvolutionChain {
  const columns: EvolutionChain = [];
  let level: RawChainLink[] = [root];
  while (level.length) {
    const nodes: EvolutionNode[] = level.map((link) => {
      const id = idFromUrl(link.species.url);
      const detail = link.evolution_details?.[0];
      return {
        id,
        name: link.species.name,
        displayName: titleCase(link.species.name),
        artwork: officialArtwork(id),
        trigger: describeTrigger(detail),
      };
    });
    columns.push(nodes);
    level = level.flatMap((l) => l.evolves_to);
  }
  return columns;
}

function describeTrigger(detail?: RawChainLink["evolution_details"][number]): string | null {
  if (!detail) return null;
  if (detail.min_level) return `Lv. ${detail.min_level}`;
  if (detail.item) return `Use ${titleCase(detail.item.name)}`;
  if (detail.held_item) return `Hold ${titleCase(detail.held_item.name)}`;
  if (detail.min_happiness) return "High Friendship";
  if (detail.known_move) return `Learn ${titleCase(detail.known_move.name)}`;
  if (detail.trigger?.name === "trade") return "Trade";
  return null;
}

export async function getEvolutionChain(url: string): Promise<EvolutionChain> {
  const raw = await api<RawEvolutionChain>(url);
  return flattenChain(raw.chain);
}

/* ------------------------------ Listing ------------------------------ */

interface RawList {
  count: number;
  results: { name: string; url: string }[];
}

/** Full national-dex index (names + ids), fetched once and cached. */
export async function getPokemonIndex(limit = 1025): Promise<PokemonListEntry[]> {
  const data = await api<RawList>(`/pokemon?limit=${limit}&offset=0`);
  return data.results
    .map((r) => {
      const id = idFromUrl(r.url);
      return { id, name: r.name, displayName: titleCase(r.name), dex: formatDex(id) };
    })
    .filter((e) => e.id > 0 && e.id <= limit)
    .sort((a, b) => a.id - b.id);
}

/** Ids belonging to a given type (e.g. "fire"). */
export async function getIdsByType(type: string): Promise<number[]> {
  const data = await api<{ pokemon: { pokemon: { url: string } }[] }>(`/type/${type}`);
  return data.pokemon.map((p) => idFromUrl(p.pokemon.url)).filter((id) => id > 0);
}

/** Ids that have a given ability. */
export async function getIdsByAbility(ability: string): Promise<number[]> {
  const data = await api<{ pokemon: { pokemon: { url: string } }[] }>(`/ability/${ability}`);
  return data.pokemon.map((p) => idFromUrl(p.pokemon.url)).filter((id) => id > 0);
}

/** Index of all abilities (for the ability filter dropdown). */
export async function getAbilityIndex(): Promise<{ name: string; label: string }[]> {
  const data = await api<RawList>(`/ability?limit=400&offset=0`);
  return data.results
    .map((r) => ({ name: r.name, label: titleCase(r.name) }))
    .sort((a, b) => a.label.localeCompare(b.label));
}
