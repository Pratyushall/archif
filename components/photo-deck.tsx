"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { LocationName } from "@/lib/types";

interface PhotoDeckProps {
  images: string[];
  locationName: LocationName;
}

export function PhotoDeck({ images, locationName }: PhotoDeckProps) {
  const [deckImages, setDeckImages] = useState(images);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    setTimeout(() => {
      setDeckImages((current) => [...current.slice(1), current[0]]);
      setIsAnimating(false);
    }, 400);
  };

  const currentIndex = images.length - deckImages.length;
  const displayIndex = (currentIndex + 1) % images.length;

  const topCard = deckImages[0];
  const leftCard = deckImages[deckImages.length - 1];
  const rightCard = deckImages[1] || deckImages[0];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full relative py-12 px-4">
      <div className="mb-8 text-sm tracking-wider text-black/60">
        {String(displayIndex).padStart(2, "0")} /{" "}
        {String(images.length).padStart(2, "0")}
      </div>

      <div className="relative w-full max-w-sm h-96">
        {deckImages.length > 1 && (
          <motion.div
            className="absolute left-0 top-1/2 w-32 h-48 rounded-sm overflow-hidden shadow-lg transform -translate-y-1/2"
            initial={{ opacity: 0, x: -20, rotateZ: -8 }}
            animate={{ opacity: 0.4, x: 0, rotateZ: -8 }}
            exit={{ opacity: 0, x: -20, rotateZ: -8 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ zIndex: deckImages.length - 2 }}
          >
            <img
              src={leftCard}
              alt="Left card"
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        <motion.div
          key={topCard}
          className="absolute left-1/2 top-1/2 w-48 h-64 rounded-sm overflow-hidden shadow-2xl cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
          onClick={handleClick}
          initial={{ opacity: 0, y: 20, rotateZ: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            y: 0,
            rotateZ: isAnimating ? -15 : 0,
            scale: 1,
            x: isAnimating ? -300 : 0,
          }}
          exit={{ opacity: 0, y: 20, rotateZ: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          style={{ zIndex: 10 }}
        >
          <img
            src={topCard}
            alt={`${locationName} - Image ${displayIndex}`}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {deckImages.length > 1 && (
          <motion.div
            className="absolute right-0 top-1/2 w-32 h-48 rounded-sm overflow-hidden shadow-lg transform -translate-y-1/2"
            initial={{ opacity: 0, x: 20, rotateZ: 8 }}
            animate={{ opacity: 0.4, x: 0, rotateZ: 8 }}
            exit={{ opacity: 0, x: 20, rotateZ: 8 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ zIndex: deckImages.length - 2 }}
          >
            <img
              src={rightCard}
              alt="Right card"
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        {[2, 3].map((layer) => (
          <motion.div
            key={`layer-${layer}`}
            className="absolute left-1/2 top-1/2 w-48 h-64 rounded-sm overflow-hidden shadow-xl transform -translate-x-1/2 -translate-y-1/2"
            animate={{
              y: layer * 12,
              x: layer * -4,
              rotateZ: layer * 2,
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ zIndex: 10 - layer }}
          >
            <div className="w-full h-full bg-black/5" />
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-xs tracking-widest text-black/40 uppercase">
        Click to advance
      </div>
    </div>
  );
}
