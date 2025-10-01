import AppLayout from "@/components/layout/app-layout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <AppLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background/60" />
        {/* Soft radial glow behind the title */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-72 md:h-[28rem] md:w-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-28">
          <div className="mb-12 md:mb-16">
            <span className="inline-block h-1 w-16 rounded bg-primary mb-6" />
            <h1 className="text-[2.5rem] leading-tight md:text-7xl md:leading-[1.05] font-extrabold tracking-tight font-headline animate-page-in">
              Explore the Monuments of India
            </h1>
            <p className="mt-5 text-lg md:text-2xl text-muted-foreground max-w-3xl animate-page-in" style={{animationDelay:'60ms'}}>
              Monumental India is your companion to discover the country's architectural wonders. Dive into carefully curated stories, view interactive 3D models, and learn about history, architecture, and culture in a beautiful, distraction‑free experience.
            </p>
            <div className="mt-10 flex gap-4 animate-page-in" style={{animationDelay:'120ms'}}>
              <Button
                asChild
                size="lg"
                className="group hover-lift active-press tap-lg text-base md:text-lg px-6 md:px-8 py-5 md:py-6 shadow-lg shadow-primary/10 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:scale-105"
              >
                <Link href="/explore" className="flex items-center gap-2">
                  <span>Start Your Journey</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 opacity-0 group-hover:opacity-100" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
