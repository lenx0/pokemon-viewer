"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PokemonCard } from "@/components/catalog/pokemon-card";
import { formatDex, titleCase } from "@/lib/utils";

const STARTERS = [1, 4, 7, 152, 155, 158, 252, 255, 258, 387, 390, 393];

export function FeaturedRail() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Iconic starters</h2>
          <p className="mt-1 text-sm text-soft">A few favorites to get you started.</p>
        </div>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 no-scrollbar md:mx-0 md:px-0">
        {STARTERS.map((id, i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: (i % 6) * 0.05 }}
            className="w-44 shrink-0 snap-start sm:w-52"
          >
            <PokemonCard entry={{ id, name: "", displayName: titleCase(starterName(id)), dex: formatDex(id) }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function starterName(id: number): string {
  const names: Record<number, string> = {
    1: "bulbasaur", 4: "charmander", 7: "squirtle",
    152: "chikorita", 155: "cyndaquil", 158: "totodile",
    252: "treecko", 255: "torchic", 258: "mudkip",
    387: "turtwig", 390: "chimchar", 393: "piplup",
  };
  return names[id] ?? `pokemon ${id}`;
}
