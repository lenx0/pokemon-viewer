"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Box, Ruler, Sparkles, Weight, Zap } from "lucide-react";
import { ViewerMount } from "@/components/viewer/viewer-mount";
import { usePokemon } from "@/hooks/use-pokemon";
import { TypeBadge } from "@/components/ui/type-badge";
import { Button } from "@/components/ui/button";
import { HERO_FEATURED, TYPE_COLORS } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const id = HERO_FEATURED[index];
  const { data: pokemon } = usePokemon(id);
  const accent = pokemon ? TYPE_COLORS[pokemon.types[0]]?.glow ?? "139,92,246" : "139,92,246";

  // auto-cycle the featured Pokémon
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % HERO_FEATURED.length), 7000);
    return () => clearInterval(t);
  }, []);

  // mouse-tracking parallax for the text column
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });
  const containerRef = useRef<HTMLDivElement>(null);

  function onMouseMove(e: React.MouseEvent) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={onMouseMove}
      className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-8 md:px-6 lg:min-h-[82vh] lg:grid-cols-2 lg:gap-4 lg:pt-4"
    >
      {/* Text column */}
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
        className="relative z-10 order-2 lg:order-1"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-soft"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
          </span>
          A Pokédex from the future · 1000+ models in 3D
        </motion.div>

        <h1 className="mt-5 text-balance text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          See every Pokémon in
          <span className="block animated-gradient-text">living 3D.</span>
        </h1>

        <p className="mt-5 max-w-md text-pretty text-base text-soft md:text-lg">
          Rotate, zoom and animate any Pokémon in a premium, interactive viewer. Explore stats, abilities and
          full evolution chains — all in one place.
        </p>

        {/* Featured name + quick stats */}
        <div className="mt-7 min-h-[120px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
            >
              {pokemon ? (
                <>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-soft">{pokemon.dex}</span>
                    <h2 className="text-2xl font-bold">{pokemon.displayName}</h2>
                    <div className="flex gap-1.5">
                      {pokemon.types.map((t) => (
                        <TypeBadge key={t} type={t} size="sm" />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatChip icon={<Zap className="h-3.5 w-3.5" />} label="BST" value={pokemon.statTotal} />
                    <StatChip icon={<Ruler className="h-3.5 w-3.5" />} label="Height" value={`${pokemon.height} m`} />
                    <StatChip icon={<Weight className="h-3.5 w-3.5" />} label="Weight" value={`${pokemon.weight} kg`} />
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <Skeleton className="h-7 w-48" />
                  <Skeleton className="h-8 w-64" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/explore">
            <Button size="lg" className="group">
              <Box className="h-5 w-5" />
              Explore Pokémon
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href={`/pokemon/${id}`}>
            <Button size="lg" variant="glass">
              <Sparkles className="h-5 w-5" />
              View {pokemon?.displayName ?? "details"}
            </Button>
          </Link>
        </div>

        {/* featured selector dots */}
        <div className="mt-7 flex items-center gap-2">
          {HERO_FEATURED.map((fid, i) => (
            <button
              key={fid}
              onClick={() => setIndex(i)}
              aria-label={`Feature Pokémon ${fid}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-7 bg-gradient-to-r from-violet-500 to-sky-500" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* 3D viewer column */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative order-1 h-[44vh] min-h-[340px] w-full lg:order-2 lg:h-[70vh]"
      >
        <ViewerMount id={id} accent={accent} compact className="h-full w-full" />
      </motion.div>
    </section>
  );
}

function StatChip({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-sm">
      <span className="text-violet-400">{icon}</span>
      <span className="text-soft">{label}</span>
      <span className="font-semibold tabular-nums">{value}</span>
    </span>
  );
}
