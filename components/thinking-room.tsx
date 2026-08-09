"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function ThinkingRoom() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      <section
        id="thinking"
        className="
          relative isolate flex min-h-screen w-full items-center
          overflow-hidden bg-[#050504] px-6 py-28
          sm:px-10 lg:px-16 lg:py-36
        "
      >
        {/* Warm ambient light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background: `
              radial-gradient(
                circle at 70% 48%,
                rgba(174, 116, 31, 0.12) 0%,
                rgba(88, 53, 13, 0.05) 25%,
                transparent 56%
              )
            `,
          }}
        />

        {/* Very subtle grain */}
        <svg
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-10
            h-full w-full opacity-[0.07]
          "
        >
          <filter id="thinking-room-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              seed="22"
              stitchTiles="stitch"
            />
          </filter>

          <rect width="100%" height="100%" filter="url(#thinking-room-grain)" />
        </svg>

        {/* Vignette */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-10
            bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.28)_58%,rgba(0,0,0,0.86)_100%)]
          "
        />

        <div
          className="
            mx-auto grid w-full max-w-[1320px]
            items-center gap-16
            lg:grid-cols-[0.8fr_1.2fr] lg:gap-20
          "
        >
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, amount: 0.35 }}
            className="relative z-10 max-w-xl"
          >
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c7943c]/60" />

              <p
                className="
                  text-[10px] uppercase tracking-[0.4em]
                  text-[#cfa04e]
                "
              >
                Behind the work
              </p>
            </div>

            <h2
              className="
                text-[clamp(4rem,8vw,8rem)]
                leading-[0.78] tracking-[-0.045em]
                text-[#eee5d4]
              "
              style={{
                fontFamily: '"JB Cursive", cursive',
                fontWeight: 400,
              }}
            >
              The Thinking
              <span className="block">Room</span>
            </h2>

            <p
              className="
                mt-10 max-w-md text-sm font-light
                leading-7 text-white/45 sm:text-base sm:leading-8
              "
            >
              Some doors are designed to keep people out. This one is merely
              waiting to see who is curious enough to enter.
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.8 }}
              viewport={{ once: true }}
              className="
                mt-8 text-[10px] uppercase tracking-[0.32em]
                text-[#d2a34d]/70
              "
            >
              Find the light
            </motion.p>
          </motion.div>

          {/* Door */}
          <motion.div
            initial={{
              opacity: 0,
              x: 34,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
            }}
            transition={{
              delay: 0.15,
              duration: 1.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true, amount: 0.25 }}
            className="
              relative mx-auto w-full max-w-[760px]
              overflow-hidden
            "
          >
            <div
              className="
                relative aspect-[4/3] w-full overflow-hidden
                bg-black
              "
            >
              <Image
                src="/images/door.png"
                alt="The entrance to the Thinking Room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Soft shadowing over the image */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0
                  bg-[linear-gradient(90deg,rgba(0,0,0,0.22),transparent_35%,transparent_72%,rgba(0,0,0,0.18))]
                "
              />

              {/* Clickable golden orbit */}
              <motion.button
                type="button"
                aria-label="Open the Thinking Room"
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                className="
                  group absolute left-1/2 top-1/2 z-20
                  flex h-24 w-24 -translate-x-1/2 -translate-y-1/2
                  items-center justify-center rounded-full
                  focus:outline-none focus-visible:ring-1
                  focus-visible:ring-[#d5a546]
                  sm:h-28 sm:w-28
                "
              >
                {/* Outer orbit */}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="
                    absolute inset-0 rounded-full
                    border border-[#d4a344]/35
                    shadow-[0_0_28px_rgba(211,161,67,0.12)]
                  "
                >
                  <span
                    className="
                      absolute left-1/2 top-[-3px]
                      h-2 w-2 -translate-x-1/2
                      rounded-full bg-[#e0b45d]
                      shadow-[0_0_10px_rgba(224,180,93,0.9)]
                    "
                  />
                </motion.span>

                {/* Inner orbit */}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="
                    absolute inset-[16%] rounded-full
                    border border-[#e1b45d]/20
                  "
                />

                {/* Breathing core */}
                <motion.span
                  aria-hidden="true"
                  animate={{
                    scale: [1, 1.18, 1],
                    opacity: [0.75, 1, 0.75],
                    boxShadow: [
                      "0 0 14px rgba(224,180,93,0.35)",
                      "0 0 34px rgba(224,180,93,0.72)",
                      "0 0 14px rgba(224,180,93,0.35)",
                    ],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    relative h-3.5 w-3.5 rounded-full
                    bg-[#e0b45d]
                  "
                />

                {/* Hover halo */}
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-[-18px] rounded-full
                    bg-[#d9a52e]/0 blur-2xl
                    transition-colors duration-700
                    group-hover:bg-[#d9a52e]/10
                  "
                />
              </motion.button>
            </div>

            <div
              aria-hidden="true"
              className="
                mx-auto h-px w-[76%]
                bg-gradient-to-r
                from-transparent via-[#c9973f]/40 to-transparent
              "
            />
          </motion.div>
        </div>
      </section>

      {/* Full-screen second image */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="fixed inset-0 z-[200] bg-black"
          >
            <motion.div
              initial={{
                scale: 1.06,
                filter: "blur(10px)",
              }}
              animate={{
                scale: 1,
                filter: "blur(0px)",
              }}
              exit={{
                scale: 1.02,
                filter: "blur(5px)",
              }}
              transition={{
                duration: 1.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0"
            >
              <Image
                src="/images/doorframe4.jpeg"
                alt="Inside the Thinking Room"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>

            {/* Cinematic overlay */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0
                bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.36)_72%,rgba(0,0,0,0.78)_100%)]
              "
            />

            {/* Close */}
            <motion.button
              type="button"
              aria-label="Close the Thinking Room"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="
                absolute right-5 top-5 z-20
                flex h-11 w-11 items-center justify-center
                rounded-full border border-white/15
                bg-black/35 text-white/65
                backdrop-blur-md transition-all duration-300
                hover:border-white/35 hover:bg-black/55
                hover:text-white
                sm:right-8 sm:top-8
              "
            >
              <X className="h-4 w-4" />
            </motion.button>

            {/* Small line inside the room */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="
                absolute bottom-10 left-1/2 z-10
                w-[calc(100%-48px)] max-w-2xl
                -translate-x-1/2 text-center
                sm:bottom-14
              "
            >
              <p
                className="
                  text-sm font-light leading-7
                  tracking-wide text-white/65
                  sm:text-base
                "
              >
                Every building begins its life as an impossible place.
              </p>

              <div
                className="
                  mx-auto mt-5 h-px w-24
                  bg-gradient-to-r
                  from-transparent via-[#d0a04a]/70 to-transparent
                "
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
