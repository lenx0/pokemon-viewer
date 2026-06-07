"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchCommand } from "@/components/search/search-command";

const links = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="mx-auto max-w-7xl px-4">
          <nav
            className={cn(
              "flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-500",
              scrolled ? "glass-strong shadow-premium" : "bg-transparent",
            )}
          >
            <Link href="/" className="group flex items-center gap-2.5 pl-1.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 shadow-lg shadow-indigo-500/40">
                <Sparkles className="h-5 w-5 text-white" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 opacity-60 blur-md transition-opacity group-hover:opacity-90" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Pokémon<span className="text-gradient"> Viewer</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {links.map((l) => {
                const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "relative rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                      active ? "text-[var(--fg)]" : "text-soft hover:text-[var(--fg)]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex h-10 items-center gap-2 rounded-xl glass px-3 text-sm text-soft transition-all hover:scale-[1.02] hover:text-[var(--fg)]"
                aria-label="Search Pokémon"
              >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline">Search…</span>
                <kbd className="hidden rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] font-medium sm:inline">
                  ⌘K
                </kbd>
              </button>
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>
      <SearchCommand open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
