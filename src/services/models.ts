import { MAX_DEX, MODEL_CDN } from "@/lib/constants";
import type { ModelKind } from "@/types/pokemon";
import { homeRender, showdownGif } from "@/services/pokeapi";

/**
 * 3D model resolution pipeline.
 *
 * Primary source: Pokemon-3D-api/assets served via jsDelivr — optimized,
 * Draco-compressed GLB files with permissive CORS headers, covering dex 1..~1025
 * plus shiny variants.
 *
 * Fallbacks (handled by the viewer component) when no GLB exists:
 *   1. Pokémon HOME high-res 3D render shown on a lit billboard.
 *   2. Animated Showdown sprite.
 */

export function glbUrl(id: number, kind: ModelKind = "regular"): string {
  return `${MODEL_CDN}/${kind}/${id}.glb`;
}

export function hasModelCandidate(id: number): boolean {
  return id > 0 && id <= MAX_DEX;
}

/** Billboard fallback image (used when GLB load fails). */
export function fallbackImage(id: number, shiny = false): string {
  return homeRender(id, shiny);
}

export function animatedFallback(id: number): string {
  return showdownGif(id);
}

/**
 * HEAD-check a GLB on the client to decide whether to attempt 3D load.
 * Results are memoized for the session.
 */
const availabilityCache = new Map<string, boolean>();

export async function checkModelAvailable(id: number, kind: ModelKind = "regular"): Promise<boolean> {
  const url = glbUrl(id, kind);
  if (availabilityCache.has(url)) return availabilityCache.get(url)!;
  try {
    const res = await fetch(url, { method: "HEAD" });
    const ok = res.ok;
    availabilityCache.set(url, ok);
    return ok;
  } catch {
    availabilityCache.set(url, false);
    return false;
  }
}
