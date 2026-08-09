"use client";

import { useState } from "react";

import SiteReveal from "@/components/SiteReveal";
import RevealAnimation from "@/components/RevealAnimation";

import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { LocationChips } from "@/components/location-chips";
import { Portfolio } from "@/components/portfolio";
import { Story } from "@/components/story";
import { ThinkingRoom } from "@/components/thinking-room";
import { SayHello } from "@/components/say-hello";
import { Footer } from "@/components/footer";
import { PeopleStory } from "@/components/people-story";

type RevealStage = "site" | "universe" | "complete";

export default function Page() {
  const [revealStage, setRevealStage] = useState<RevealStage>("site");

  const homepageVisible = revealStage === "complete";

  return (
    <>
      {revealStage === "site" && (
        <SiteReveal onEnter={() => setRevealStage("universe")} />
      )}

      {revealStage === "universe" && (
        <RevealAnimation onComplete={() => setRevealStage("complete")} />
      )}

      <main
        className={`w-full overflow-x-hidden bg-background text-foreground transition-opacity duration-1000 ${
          homepageVisible
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <Header />
        <Hero />
        <LocationChips />
        <Portfolio />
        <PeopleStory />
        <ThinkingRoom />
        <SayHello />
        <Footer />
      </main>
    </>
  );
}
