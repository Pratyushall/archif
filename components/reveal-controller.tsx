"use client";

import { useState } from "react";
import RevealAnimation from "@/components/RevealAnimation";
import SiteReveal from "@/components/SiteReveal";

type RevealStage = "logo" | "animation" | "complete";

export function RevealController() {
  const [stage, setStage] = useState<RevealStage>("logo");

  if (stage === "complete") {
    return null;
  }

  return (
    <>
      {stage === "logo" && (
        <SiteReveal
          onEnter={() => {
            setStage("animation");
          }}
        />
      )}

      {stage === "animation" && (
        <RevealAnimation
          onComplete={() => {
            setStage("complete");
          }}
        />
      )}
    </>
  );
}
