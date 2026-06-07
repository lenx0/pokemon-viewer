"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, GitBranch } from "lucide-react";
import { useEvolutionChain } from "@/hooks/use-pokemon";
import { officialArtwork } from "@/services/pokeapi";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface Props {
  url: string | null;
  currentId: number;
}

export function EvolutionChain({ url, currentId }: Props) {
  const { data: chain, isLoading } = useEvolutionChain(url);

  if (!url) return null;

  return (
    <div className="rounded-3xl glass p-6 shadow-premium">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
        <GitBranch className="h-5 w-5 text-violet-400" />
        Evolution chain
      </h2>

      {isLoading && (
        <div className="flex items-center justify-center gap-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-28 w-24 rounded-2xl" />
          ))}
        </div>
      )}

      {chain && (
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
          {chain.map((stage, si) => (
            <div key={si} className="flex items-center gap-2 md:gap-4">
              {si > 0 && (
                <div className="flex flex-col items-center text-soft">
                  <ChevronRight className="h-5 w-5" />
                </div>
              )}
              <div className="flex flex-col gap-3">
                {stage.map((node) => {
                  const isCurrent = node.id === currentId;
                  return (
                    <Link key={node.id} href={`/pokemon/${node.id}`} scroll>
                      <motion.div
                        whileHover={{ y: -4, scale: 1.03 }}
                        className={cn(
                          "group relative grid w-24 place-items-center rounded-2xl border p-3 transition-colors md:w-28",
                          isCurrent
                            ? "border-violet-400/60 bg-violet-500/10"
                            : "border-[var(--border)] bg-white/5 hover:border-violet-400/40",
                        )}
                      >
                        {node.trigger && (
                          <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--bg-soft)] px-2 py-0.5 text-[10px] font-medium text-soft shadow">
                            {node.trigger}
                          </span>
                        )}
                        <img
                          src={node.artwork ?? officialArtwork(node.id)}
                          alt={node.displayName}
                          loading="lazy"
                          className="h-16 w-16 object-contain transition-transform group-hover:scale-110 md:h-20 md:w-20"
                        />
                        <span className={cn("mt-1 truncate text-xs font-medium", isCurrent && "text-violet-300")}>
                          {node.displayName}
                        </span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
