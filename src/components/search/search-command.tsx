"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft, Loader2 } from "lucide-react";
import { usePokemonIndex } from "@/hooks/use-pokemon";
import { officialArtwork } from "@/services/pokeapi";
import type { PokemonListEntry } from "@/types/pokemon";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export function SearchCommand({ open, onOpenChange }: Props) {
  const router = useRouter();
  const { data, isLoading } = usePokemonIndex();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!data) return [];
    const term = query.trim().toLowerCase();
    if (!term) return data.slice(0, 8);
    const num = term.replace(/^#/, "");
    return data
      .filter(
        (e) =>
          e.name.includes(term) ||
          e.displayName.toLowerCase().includes(term) ||
          String(e.id) === num ||
          e.dex.includes(num),
      )
      .slice(0, 30);
  }, [data, query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  function go(entry: PokemonListEntry) {
    onOpenChange(false);
    router.push(`/pokemon/${entry.id}`);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      onOpenChange(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Pokémon"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="glass-strong relative w-full max-w-xl overflow-hidden rounded-2xl shadow-premium"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4">
              <Search className="h-5 w-5 text-soft" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or Pokédex number…"
                className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-soft/60"
              />
              {isLoading && <Loader2 className="h-4 w-4 animate-spin text-soft" />}
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && !isLoading && (
                <p className="px-3 py-8 text-center text-sm text-soft">No Pokémon found for “{query}”.</p>
              )}
              {results.map((entry, i) => (
                <button
                  key={entry.id}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(entry)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    i === active ? "bg-white/10" : "hover:bg-white/5"
                  }`}
                >
                  <img
                    src={officialArtwork(entry.id)}
                    alt=""
                    loading="lazy"
                    className="h-10 w-10 shrink-0 object-contain"
                  />
                  <span className="flex-1 font-medium">{entry.displayName}</span>
                  <span className="font-mono text-xs text-soft">{entry.dex}</span>
                  {i === active && <CornerDownLeft className="h-4 w-4 text-soft" />}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 text-[11px] text-soft">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">↑</kbd>
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">↓</kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">esc</kbd>
                to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
