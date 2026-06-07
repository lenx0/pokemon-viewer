import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { FeatureSection } from "@/components/home/feature-section";
import { FeaturedRail } from "@/components/home/featured-rail";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedRail />
      <FeatureSection />

      {/* CTA band */}
      <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] glass-strong p-10 text-center shadow-premium md:p-16">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-sky-500/30 blur-3xl" />
          <h2 className="relative text-3xl font-bold tracking-tight md:text-5xl">
            Ready to meet them <span className="animated-gradient-text">all?</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-soft">
            Dive into the full catalog and bring every Pokémon to life in three dimensions.
          </p>
          <div className="relative mt-7 flex justify-center">
            <Link href="/explore">
              <Button size="lg" className="group">
                Open the Pokédex
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
