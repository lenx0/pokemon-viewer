"use client";

import { motion } from "framer-motion";
import { Boxes, Filter, GitBranch, Move3d, Palette, Search } from "lucide-react";

const features = [
  {
    icon: Move3d,
    title: "True 3D models",
    desc: "Over 1000 optimized GLB models you can rotate, zoom and animate in real time.",
    color: "from-violet-500 to-indigo-500",
  },
  {
    icon: GitBranch,
    title: "Evolution chains",
    desc: "Walk the full evolution line and swap the viewer instantly — no page reloads.",
    color: "from-sky-500 to-cyan-500",
  },
  {
    icon: Filter,
    title: "Powerful filters",
    desc: "Slice the Pokédex by type, generation, region, ability and base stats.",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: Search,
    title: "Instant search",
    desc: "Find any Pokémon by name or number with ⌘K — results appear as you type.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Palette,
    title: "Shiny & lighting",
    desc: "Toggle shiny forms and switch HDRI environments for cinematic renders.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Boxes,
    title: "Rich data",
    desc: "Base stats, hidden abilities, height, weight, genus and Pokédex lore.",
    color: "from-rose-500 to-red-500",
  },
];

export function FeatureSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <div className="mb-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight md:text-4xl"
        >
          Everything a trainer needs
        </motion.h2>
        <p className="mx-auto mt-3 max-w-xl text-soft">
          A premium viewer engineered for performance, built on PokéAPI and community 3D assets.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative overflow-hidden rounded-3xl glass p-6 shadow-premium transition-transform hover:-translate-y-1"
          >
            <div
              className={`mb-4 inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.color} shadow-lg`}
            >
              <f.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-sm text-soft">{f.desc}</p>
            <div
              className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${f.color} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
