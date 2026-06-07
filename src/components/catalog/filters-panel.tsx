"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { ALL_TYPES, GENERATIONS, TYPE_COLORS } from "@/lib/constants";
import { useFilterStore, type SortKey } from "@/store/filter-store";
import { useAbilityIndex } from "@/hooks/use-pokemon";
import { TypeBadge } from "@/components/ui/type-badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "dex-asc", label: "Dex ↑" },
  { key: "dex-desc", label: "Dex ↓" },
  { key: "name-asc", label: "A → Z" },
  { key: "name-desc", label: "Z → A" },
  { key: "stat-desc", label: "Strongest" },
];

export function FiltersPanel({ total }: { total: number }) {
  const f = useFilterStore();
  const [advanced, setAdvanced] = useState(false);
  const { data: abilities } = useAbilityIndex();
  const activeCount = f.activeCount();

  return (
    <div className="rounded-3xl glass p-4 shadow-premium md:p-5">
      {/* Search + sort + counts */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <input
            value={f.search}
            onChange={(e) => f.setSearch(e.target.value)}
            placeholder="Filter by name or number…"
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 text-sm outline-none transition-colors focus:border-violet-400/60 focus:ring-2 focus:ring-[var(--ring)]"
            aria-label="Filter Pokémon"
          />
          {f.search && (
            <button
              onClick={() => f.setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-soft hover:text-[var(--fg)]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-white/5 p-1">
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => f.setSort(s.key)}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                f.sort === s.key ? "bg-white/15 text-[var(--fg)]" : "text-soft hover:text-[var(--fg)]",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <Button
          variant={advanced ? "primary" : "glass"}
          size="sm"
          onClick={() => setAdvanced((v) => !v)}
          className="gap-2"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white/25 px-1 text-[10px] font-bold">
              {activeCount}
            </span>
          )}
          <ChevronDown className={cn("h-4 w-4 transition-transform", advanced && "rotate-180")} />
        </Button>

        <span className="ml-auto text-sm text-soft">
          <span className="font-semibold text-[var(--fg)]">{total}</span> Pokémon
        </span>
      </div>

      {/* Type chips — always visible */}
      <div className="mt-4 flex flex-wrap gap-2">
        {ALL_TYPES.map((t) => {
          const active = f.types.includes(t);
          return (
            <button
              key={t}
              onClick={() => f.toggleType(t)}
              className={cn(
                "transition-all duration-200",
                active ? "scale-105" : "opacity-55 grayscale hover:opacity-100 hover:grayscale-0",
              )}
              aria-pressed={active}
            >
              <TypeBadge type={t} size="sm" />
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {advanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid gap-5 border-t border-[var(--border)] pt-5 md:grid-cols-2">
              {/* Generation / Region */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-soft">
                  Generation / Region
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <Chip active={f.generation === null} onClick={() => f.setGeneration(null)}>
                    All
                  </Chip>
                  {GENERATIONS.map((g) => (
                    <Chip key={g.id} active={f.generation === g.id} onClick={() => f.setGeneration(g.id)}>
                      {g.regionLabel}
                    </Chip>
                  ))}
                </div>
              </div>

              {/* Ability */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-soft">Ability</label>
                <select
                  value={f.ability ?? ""}
                  onChange={(e) => f.setAbility(e.target.value || null)}
                  className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 text-sm outline-none focus:border-violet-400/60"
                >
                  <option value="">Any ability</option>
                  {abilities?.map((a) => (
                    <option key={a.name} value={a.name}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sliders */}
              <RangeRow
                label="Min. base stat total"
                value={f.minStatTotal}
                max={720}
                step={20}
                onChange={f.setMinStatTotal}
                suffix=""
              />
              <RangeRow
                label="Min. height"
                value={f.minHeight}
                max={10}
                step={0.5}
                onChange={f.setMinHeight}
                suffix=" m"
              />
              <RangeRow
                label="Min. weight"
                value={f.minWeight}
                max={500}
                step={10}
                onChange={f.setMinWeight}
                suffix=" kg"
              />

              <div className="flex items-end">
                <Button variant="outline" size="sm" onClick={f.reset} className="gap-2">
                  <X className="h-4 w-4" /> Reset all filters
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
        active
          ? "border-transparent bg-gradient-to-r from-violet-600 to-sky-500 text-white shadow"
          : "border-[var(--border)] text-soft hover:text-[var(--fg)] hover:bg-white/5",
      )}
    >
      {children}
    </button>
  );
}

function RangeRow({
  label,
  value,
  max,
  step,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wide text-soft">{label}</label>
        <span className="font-mono text-xs font-semibold">
          {value > 0 ? `${value}${suffix}` : "—"}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-violet-500"
        style={{ accentColor: TYPE_COLORS.psychic.from }}
      />
    </div>
  );
}
