"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const words = [
  {
    text: "The",
    position: "left-[10%] top-[18%] md:left-[18%] md:top-[16%]",
    delay: 0.1,
  },
  {
    text: "poetry",
    position: "right-[7%] top-[34%] md:right-[14%] md:top-[30%]",
    delay: 0.3,
  },
  {
    text: "of",
    position: "left-[18%] top-[55%] md:left-[32%] md:top-[52%]",
    delay: 0.5,
  },
  {
    text: "architecture",
    position: "left-1/2 bottom-[20%] -translate-x-1/2 md:bottom-[16%]",
    delay: 0.7,
  },
];

const particles = [
  { left: "8%", top: "22%", delay: "0s" },
  { left: "18%", top: "72%", delay: "0.2s" },
  { left: "32%", top: "12%", delay: "0.45s" },
  { left: "45%", top: "82%", delay: "0.7s" },
  { left: "58%", top: "18%", delay: "0.1s" },
  { left: "72%", top: "68%", delay: "0.55s" },
  { left: "84%", top: "28%", delay: "0.3s" },
  { left: "92%", top: "76%", delay: "0.8s" },
  { left: "25%", top: "45%", delay: "0.65s" },
  { left: "67%", top: "48%", delay: "0.4s" },
  { left: "38%", top: "62%", delay: "0.15s" },
  { left: "78%", top: "86%", delay: "0.75s" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <Image
        src="/images/hero3.jpeg"
        alt="Archidius architecture"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/55" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.82)_100%)]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:url('data:image/svg+xml,%3Csvg_viewBox=%220_0_180_180%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22noise%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%220.9%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23noise)%22_opacity=%220.7%22/%3E%3C/svg%3E')]" />

      <div className="relative z-10 min-h-screen w-full">
        {words.map((word) => (
          <motion.div
            key={word.text}
            className={`group absolute ${word.position}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: word.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span
              className="
                relative z-10 block cursor-default
                text-[clamp(3rem,8vw,8rem)]
                leading-none
                text-[#f4efe5]
                transition-all
                duration-500
                group-hover:text-[#f4c84a]
                group-hover:[text-shadow:0_0_8px_rgba(244,200,74,0.95),0_0_22px_rgba(217,165,46,0.65),0_0_55px_rgba(217,165,46,0.3)]
              "
              style={{ fontFamily: "AncientTotem, monospace" }}
            >
              {word.text}
            </span>

            <div className="pointer-events-none absolute inset-[-60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {particles.map((particle, index) => (
                <span
                  key={index}
                  className="
                    absolute h-[2px] w-[2px]
                    rounded-full
                    bg-[#f4c84a]
                    shadow-[0_0_6px_rgba(244,200,74,0.95)]
                    animate-pulse
                  "
                  style={{
                    left: particle.left,
                    top: particle.top,
                    animationDelay: particle.delay,
                  }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="
          absolute bottom-10 left-6 z-20
          max-w-[260px]
          text-xs
          uppercase
          tracking-[0.22em]
          text-white/45
          md:left-12
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      ></motion.p>

      <motion.div
        className="
          absolute bottom-10 right-6 z-20
          text-[10px]
          uppercase
          tracking-[0.28em]
          text-white/35
          md:right-12
        "
        animate={{ y: [0, 6, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        Scroll to explore
      </motion.div>
    </section>
  );
}
