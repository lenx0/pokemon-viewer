"use client";

import { motion } from "framer-motion";
import { StatBar } from "@/components/ui/stat-bar";
import type { PokemonStat } from "@/types/pokemon";

export function StatsPanel({ stats, total }: { stats: PokemonStat[]; total: number }) {
  const best = stats.reduce((a, b) => (b.value > a.value ? b : a), stats[0]);

  return (
    <div className="rounded-3xl glass p-6 shadow-premium">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Base stats</h2>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-soft">Total</span>
          <span className="rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-3 py-1 font-mono font-bold text-white">
            {total}
          </span>
        </div>
      </div>

      <div className="space-y-3.5">
        {stats.map((s, i) => (
          <StatBar key={s.key} label={s.label} value={s.value} index={i} />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-5 text-sm text-soft"
      >
        Strongest stat: <span className="font-semibold text-[var(--fg)]">{best.label}</span> ({best.value}).
      </motion.p>
    </div>
  );
}
