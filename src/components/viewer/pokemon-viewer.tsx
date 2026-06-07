"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Html, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { motion } from "framer-motion";
import {
  Expand,
  Grid3x3,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Film,
} from "lucide-react";
import { PokemonModel } from "@/components/viewer/pokemon-model";
import { ModelFallback } from "@/components/viewer/model-fallback";
import { ModelErrorBoundary } from "@/components/viewer/model-error-boundary";
import { glbUrl, fallbackImage } from "@/services/models";
import { useViewerStore } from "@/store/viewer-store";
import { cn } from "@/lib/utils";

interface PokemonViewerProps {
  id: number;
  accent?: string; // rgb triplet "r,g,b" for glow
  className?: string;
  /** smaller control set for the hero */
  compact?: boolean;
}

function Loader3D() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3 text-soft">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
        <span className="text-xs font-medium">Loading model…</span>
      </div>
    </Html>
  );
}

function FallbackSafe({ url }: { url: string }) {
  return (
    <ModelErrorBoundary resetKey={url} fallback={null}>
      <Suspense fallback={<Loader3D />}>
        <ModelFallback url={url} />
      </Suspense>
    </ModelErrorBoundary>
  );
}

interface SceneProps {
  id: number;
  shiny: boolean;
  autoRotate: boolean;
  showGrid: boolean;
  environment: string;
  animationIndex: number;
  resetSignal: number;
  onAnimations: (n: string[]) => void;
}

function Scene({
  id,
  shiny,
  autoRotate,
  showGrid,
  environment,
  animationIndex,
  resetSignal,
  onAnimations,
}: SceneProps) {
  const controls = useRef<OrbitControlsImpl>(null);
  const modelUrl = glbUrl(id, shiny ? "shiny" : "regular");
  const fbUrl = fallbackImage(id, shiny);

  useEffect(() => {
    controls.current?.reset();
  }, [resetSignal]);

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-6, 3, -4]} intensity={0.5} color="#8b9cff" />
      <spotLight position={[0, 6, 6]} angle={0.5} penumbra={1} intensity={0.6} color="#ff9ad5" />

      <Suspense fallback={<Loader3D />}>
        <group position={[0, -0.2, 0]}>
          <ModelErrorBoundary resetKey={modelUrl} fallback={<FallbackSafe url={fbUrl} />}>
            <PokemonModel url={modelUrl} animationIndex={animationIndex} onAnimations={onAnimations} />
          </ModelErrorBoundary>
        </group>
      </Suspense>

      <ContactShadows position={[0, -1.35, 0]} opacity={0.5} scale={10} blur={2.6} far={4} resolution={512} />

      {showGrid && (
        <gridHelper args={[14, 28, "#6d6f9a", "#2a2c44"]} position={[0, -1.36, 0]} />
      )}

      {/* HDRI is a progressive enhancement — if its CDN is unreachable the manual
          lights above keep the scene lit, so we isolate it behind its own boundary. */}
      <ModelErrorBoundary resetKey={environment} fallback={null}>
        <Suspense fallback={null}>
          <Environment preset={environment as "studio"} />
        </Suspense>
      </ModelErrorBoundary>

      <OrbitControls
        ref={controls}
        autoRotate={autoRotate}
        autoRotateSpeed={2.2}
        enableDamping
        dampingFactor={0.08}
        enablePan={false}
        minDistance={2.4}
        maxDistance={9}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI - 0.15}
      />
    </>
  );
}

export function PokemonViewer({ id, accent = "139,92,246", className, compact = false }: PokemonViewerProps) {
  const { autoRotate, shiny, showGrid, environment, resetSignal, toggleAutoRotate, toggleShiny, toggleGrid, requestReset } =
    useViewerStore();
  const [animationIndex, setAnimationIndex] = useState(0);
  const [animations, setAnimations] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // reset chosen animation when the Pokémon changes
  useEffect(() => {
    setAnimationIndex(0);
    setAnimations([]);
  }, [id]);

  function toggleFullscreen() {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative overflow-hidden rounded-3xl glass shadow-premium",
        "bg-[radial-gradient(circle_at_50%_30%,rgba(var(--accent),0.16),transparent_70%)]",
        className,
      )}
      style={{ ["--accent" as string]: accent }}
    >
      {/* ambient glow ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(circle at 50% 85%, rgba(${accent},0.22), transparent 55%)`,
        }}
      />

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.6, 6], fov: 42 }}
        gl={{ antialias: true, preserveDrawingBuffer: true, alpha: true }}
        className="!absolute inset-0"
      >
        <Scene
          id={id}
          shiny={shiny}
          autoRotate={autoRotate}
          showGrid={showGrid}
          environment={environment}
          animationIndex={animationIndex}
          resetSignal={resetSignal}
          onAnimations={setAnimations}
        />
      </Canvas>

      {/* Control dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 p-3">
        {animations.length > 1 && !compact && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full glass-strong px-2 py-1.5 no-scrollbar"
          >
            <Film className="ml-1 h-3.5 w-3.5 shrink-0 text-soft" />
            {animations.map((name, i) => (
              <button
                key={name + i}
                onClick={() => setAnimationIndex(i)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                  i === animationIndex ? "bg-white/15 text-[var(--fg)]" : "text-soft hover:text-[var(--fg)]",
                )}
              >
                {name.replace(/[_-]/g, " ") || `Pose ${i + 1}`}
              </button>
            ))}
          </motion.div>
        )}

        <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl glass-strong p-1.5 shadow-premium">
          <DockButton label={autoRotate ? "Pause rotation" : "Auto-rotate"} onClick={toggleAutoRotate}>
            {autoRotate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </DockButton>
          <DockButton label="Reset view" onClick={requestReset}>
            <RotateCcw className="h-4 w-4" />
          </DockButton>
          <DockButton label={shiny ? "Normal form" : "Shiny form"} active={shiny} onClick={toggleShiny}>
            <Sparkles className="h-4 w-4" />
          </DockButton>
          {!compact && (
            <DockButton label="Toggle grid" active={showGrid} onClick={toggleGrid}>
              <Grid3x3 className="h-4 w-4" />
            </DockButton>
          )}
          <DockButton label="Fullscreen" onClick={toggleFullscreen}>
            <Expand className="h-4 w-4" />
          </DockButton>
        </div>
      </div>

      {/* hint */}
      <div className="pointer-events-none absolute right-3 top-3 rounded-full glass px-3 py-1 text-[10px] font-medium text-soft opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        Drag to rotate · Scroll to zoom
      </div>
    </div>
  );
}

function DockButton({
  children,
  label,
  active,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-xl transition-all hover:scale-105",
        active ? "bg-gradient-to-br from-violet-500 to-sky-500 text-white shadow-lg" : "hover:bg-white/10 text-[var(--fg)]",
      )}
    >
      {children}
    </button>
  );
}
