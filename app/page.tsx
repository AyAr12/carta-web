"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { About } from "@/components/about";
import { HowItWorks } from "@/components/how-it-works";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";
import { GameModes } from "@/components/game-modes";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-navy">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-navy-dark via-navy to-navy-dark pointer-events-none" />
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <GameModes />
        <Features />
        <About />
        <HowItWorks />
        <FAQ />
        <Footer />
      </div>
    </main>
  );
}