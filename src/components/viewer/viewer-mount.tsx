"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

function ViewerSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("relative grid place-items-center overflow-hidden rounded-3xl glass shadow-premium", className)}>
      <div className="absolute inset-0 skeleton opacity-40" />
      <div className="relative flex flex-col items-center gap-3 text-soft">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
        <span className="text-xs font-medium">Preparing 3D scene…</span>
      </div>
    </div>
  );
}

const PokemonViewer = dynamic(
  () => import("@/components/viewer/pokemon-viewer").then((m) => m.PokemonViewer),
  { ssr: false, loading: () => <ViewerSkeleton className="h-full w-full" /> },
);

interface Props {
  id: number;
  accent?: string;
  className?: string;
  compact?: boolean;
}

/** SSR-safe entry point for the 3D viewer. */
export function ViewerMount({ id, accent, className, compact }: Props) {
  return <PokemonViewer id={id} accent={accent} className={className} compact={compact} />;
}
