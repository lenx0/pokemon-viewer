"use client";

import { useEffect, useRef, useState } from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { Search } from "lucide-react";
import { PokemonCard, PokemonCardSkeleton } from "@/components/catalog/pokemon-card";
import type { Pokemon, PokemonListEntry } from "@/types/pokemon";

interface CatalogGridProps {
  entries: PokemonListEntry[];
  enriched: Map<number, Pokemon>;
  loading: boolean;
}

function columnsFor(width: number): number {
  if (width < 480) return 2;
  if (width < 768) return 3;
  if (width < 1100) return 4;
  if (width < 1500) return 5;
  return 6;
}

export function CatalogGrid({ entries, enriched, loading }: CatalogGridProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(4);
  const [scrollMargin, setScrollMargin] = useState(0);

  useEffect(() => {
    const el = parentRef.current;
    if (!el) return;
    const measure = () => {
      setColumns(columnsFor(el.clientWidth));
      setScrollMargin(el.offsetTop);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const rowCount = Math.ceil(entries.length / columns);
  // estimated row height: card ~ width/columns (square) + meta. Recomputed on resize.
  const estimateRow = () => {
    const w = parentRef.current?.clientWidth ?? 1200;
    const gap = 20;
    const cardW = (w - gap * (columns - 1)) / columns;
    return cardW + 92; // image (square) + text rows
  };

  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: estimateRow,
    overscan: 4,
    scrollMargin,
  });

  if (loading) {
    return (
      <div
        className="grid gap-5"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: columns * 3 }).map((_, i) => (
          <PokemonCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="grid place-items-center rounded-3xl glass py-24 text-center">
        <Search className="mb-4 h-10 w-10 text-soft" />
        <p className="text-lg font-semibold">No Pokémon match your filters</p>
        <p className="mt-1 text-sm text-soft">Try clearing a filter or searching for another name.</p>
      </div>
    );
  }

  return (
    <div ref={parentRef}>
      <div style={{ height: virtualizer.getTotalSize(), position: "relative", width: "100%" }}>
        {virtualizer.getVirtualItems().map((row) => {
          const start = row.index * columns;
          const rowEntries = entries.slice(start, start + columns);
          return (
            <div
              key={row.key}
              data-index={row.index}
              ref={virtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${row.start - virtualizer.options.scrollMargin}px)`,
              }}
            >
              <div
                className="grid gap-5 pb-5"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
              >
                {rowEntries.map((entry) => (
                  <PokemonCard key={entry.id} entry={entry} preloaded={enriched.get(entry.id)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
