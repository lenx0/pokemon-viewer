"use client";

import { useRef, useState } from "react";
import { Volume2, Ruler, Weight, Sparkle, Heart, Crown } from "lucide-react";
import type { PokemonDetail } from "@/types/pokemon";
import { cn } from "@/lib/utils";

export function InfoPanel({ pokemon }: { pokemon: PokemonDetail }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  function playCry() {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.4;
    a.currentTime = 0;
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }

  const female = pokemon.genderRate >= 0 ? (pokemon.genderRate / 8) * 100 : null;

  return (
    <div className="rounded-3xl glass p-6 shadow-premium">
      <div className="flex flex-wrap items-center gap-2">
        {pokemon.isLegendary && (
          <Badge className="from-amber-500 to-yellow-400 text-amber-950">
            <Crown className="h-3.5 w-3.5" /> Legendary
          </Badge>
        )}
        {pokemon.isMythical && (
          <Badge className="from-fuchsia-500 to-pink-500 text-white">
            <Sparkle className="h-3.5 w-3.5" /> Mythical
          </Badge>
        )}
        <span className="ml-auto text-sm text-soft">{pokemon.generationLabel} · {pokemon.region}</span>
      </div>

      <p className="mt-4 text-sm font-medium text-violet-300">{pokemon.genus}</p>
      {pokemon.flavorText && <p className="mt-1.5 text-pretty text-sm leading-relaxed text-soft">{pokemon.flavorText}</p>}

      {/* physical */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Metric icon={<Ruler className="h-4 w-4" />} label="Height" value={`${pokemon.height} m`} />
        <Metric icon={<Weight className="h-4 w-4" />} label="Weight" value={`${pokemon.weight} kg`} />
        <Metric icon={<Heart className="h-4 w-4" />} label="Base happiness" value={pokemon.baseHappiness} />
        <Metric icon={<Sparkle className="h-4 w-4" />} label="Capture rate" value={pokemon.captureRate} />
      </div>

      {/* abilities */}
      <div className="mt-6">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-soft">Abilities</h3>
        <div className="flex flex-wrap gap-2">
          {pokemon.abilities.map((a) => (
            <span
              key={a.name}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-medium",
                a.isHidden
                  ? "border-violet-400/40 bg-violet-500/10 text-violet-200"
                  : "border-[var(--border)] bg-white/5",
              )}
            >
              {a.label}
              {a.isHidden && <span className="text-[10px] uppercase tracking-wide opacity-80">Hidden</span>}
            </span>
          ))}
        </div>
      </div>

      {/* gender */}
      <div className="mt-6">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-soft">Gender ratio</h3>
        {female === null ? (
          <p className="text-sm text-soft">Genderless</p>
        ) : (
          <div className="flex h-3 overflow-hidden rounded-full">
            <div className="bg-sky-500" style={{ width: `${100 - female}%` }} title={`Male ${100 - female}%`} />
            <div className="bg-pink-500" style={{ width: `${female}%` }} title={`Female ${female}%`} />
          </div>
        )}
        {female !== null && (
          <div className="mt-1.5 flex justify-between text-xs text-soft">
            <span>♂ {100 - female}%</span>
            <span>♀ {female}%</span>
          </div>
        )}
      </div>

      {pokemon.cry && (
        <>
          <audio ref={audioRef} src={pokemon.cry} onEnded={() => setPlaying(false)} preload="none" />
          <button
            onClick={playCry}
            className="mt-6 inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium transition-transform hover:scale-[1.02]"
          >
            <Volume2 className={cn("h-4 w-4", playing && "animate-pulse text-violet-400")} />
            Play cry
          </button>
        </>
      )}
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold shadow",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-white/5 p-3">
      <div className="flex items-center gap-1.5 text-soft">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <p className="mt-1 text-lg font-semibold tabular-nums">{value}</p>
    </div>
  );
}
