"use client";

import { motion } from "framer-motion";
import { STAT_MAX } from "@/lib/constants";
import { clamp } from "@/lib/utils";

interface StatBarProps {
  label: string;
  value: number;
  /** delay index for staggered animation */
  index?: number;
}

function colorFor(value: number): string {
  if (value >= 150) return "linear-gradient(90deg,#22d3ee,#3b82f6)";
  if (value >= 100) return "linear-gradient(90deg,#34d399,#10b981)";
  if (value >= 70) return "linear-gradient(90deg,#a3e635,#84cc16)";
  if (value >= 45) return "linear-gradient(90deg,#fbbf24,#f59e0b)";
  return "linear-gradient(90deg,#fb7185,#ef4444)";
}

export function StatBar({ label, value, index = 0 }: StatBarProps) {
  const pct = clamp((value / STAT_MAX) * 100, 2, 100);
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-xs font-medium text-soft">{label}</span>
      <span className="w-9 shrink-0 text-right font-mono text-sm font-semibold tabular-nums">{value}</span>
      <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: colorFor(value) }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
