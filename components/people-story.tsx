"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Person {
  name: string;
  qualification: string;
  role: string;
  image: string;
  biography: string;
}

const people: Person[] = [
  {
    name: "Ar. Yagna Teja Reddy",
    qualification: "B.Arch",
    role: "Founder & Principal Architect",
    image: "/images/yg.png",
    biography:
      "Mr. Yagna Teja Reddy is a divergent architect and prolific designer who has worked on various one-of-a-kind architectural projects and received notable recognition for setting the strength and parameters of unexplored architectural aspects, which laid the cornerstone for Archidius — The Valor of Space. Through years of learning and the exploration of unique design philosophies, his universal approach makes Archidius a nurturing and empathetic studio.",
  },
  {
    name: "Ar. T.V.R. Prasad",
    qualification: "B.Arch",
    role: "Chief Advisor & Associate Architect",
    image: "/images/prsir.png",
    biography:
      "Mr. Talupula Venkata Ramana Prasad is an admired architect, researcher and dedicated professor. He is the founder and principal architect of Prasad Architects and has worked at various reputed institutions and firms as technical head and advisor to the Government of Andhra Pradesh from 1992 to 2002 and again in 2009. With 36 years of architectural experience and expertise across varied typologies, his association forms an impeccable core for Archidius.",
  },
];

function PersonCard({ person, index }: { person: Person; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.9,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      className="group w-full"
    >
      <button
        type="button"
        onClick={() => setIsFlipped((current) => !current)}
        aria-label={`${isFlipped ? "Close biography for" : "Read about"} ${
          person.name
        }`}
        className="block w-full text-left outline-none"
      >
        <div
          className="relative min-h-[720px] w-full"
          style={{
            perspective: "1800px",
          }}
        >
          <motion.div
            className="relative min-h-[720px] w-full"
            animate={{
              rotateY: isFlipped ? 180 : 0,
            }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* Front */}
            <div
              className="
                absolute inset-0
                overflow-hidden
                border border-black/15
                bg-black
                shadow-[0_35px_110px_rgba(0,0,0,0.42)]
                transition-all duration-700
                group-hover:shadow-[0_45px_130px_rgba(0,0,0,0.58)]
              "
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              {/* Portrait */}
              <div className="relative h-[450px] overflow-hidden bg-[#f5efdf] px-7 pt-8 md:h-[500px] md:px-12 md:pt-10">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.96)_0%,rgba(248,241,218,0.56)_48%,rgba(224,207,163,0.25)_100%)]" />

                <img
                  src={person.image}
                  alt={person.name}
                  draggable={false}
                  className="
                    relative z-10
                    mx-auto h-full w-full max-w-[430px]
                    object-cover object-top
                    grayscale
                    transition-all duration-700 ease-out
                    group-hover:scale-[1.018]
                    group-hover:grayscale-0
                  "
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Only name and role */}
              <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden bg-[#050505] px-7 py-10 text-center text-white md:min-h-[220px] md:px-12">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,165,46,0.1),transparent_68%)] blur-2xl" />

                <div className="relative z-10">
                  <h2 className="text-3xl font-light leading-tight tracking-tight md:text-4xl">
                    {person.name}
                  </h2>

                  <p className="mt-3 text-sm font-light tracking-wide text-white/65 md:text-lg">
                    {person.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Back — unchanged */}
            <div
              className="
                absolute inset-0
                flex min-h-[720px] flex-col justify-between
                overflow-hidden
                border border-white/10
                bg-[#101010]
                p-8 text-[#f4efe5]
                shadow-[0_35px_110px_rgba(0,0,0,0.45)]
                md:p-12
              "
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <div className="pointer-events-none absolute right-[-15%] top-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(217,165,46,0.13),transparent_68%)] blur-2xl" />

              <div className="relative z-10">
                <p className="mb-8 text-[10px] uppercase tracking-[0.35em] text-[#d9a52e]">
                  Archidius
                </p>

                <h2 className="max-w-lg text-4xl font-light leading-[0.95] tracking-tight md:text-6xl">
                  {person.name}
                </h2>

                <p className="mt-5 text-sm text-white/50 md:text-base">
                  {person.qualification} · {person.role}
                </p>
              </div>

              <p className="relative z-10 max-w-xl text-base font-light leading-8 text-white/70 md:text-lg md:leading-9">
                {person.biography}
              </p>

              <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">
                  Click to return
                </span>

                <span className="text-2xl text-[#d9a52e]">↙</span>
              </div>
            </div>
          </motion.div>
        </div>
      </button>
    </motion.article>
  );
}

export function PeopleStory() {
  return (
    <section
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#d9a52e]
        px-5 pb-20 pt-32
        md:px-8 md:pb-28 md:pt-40
      "
    >
      {/* Golden-yellow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(
              circle at 50% 4%,
              rgba(255, 239, 162, 1) 0%,
              rgba(242, 200, 82, 0.98) 25%,
              rgba(222, 167, 43, 0.98) 52%,
              rgba(192, 126, 18, 1) 100%
            )
          `,
        }}
      />

      {/* Moving golden light */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-[10%] z-[1]
          h-[850px] w-[850px]
          -translate-x-1/2
          rounded-full
          bg-[radial-gradient(circle,rgba(255,250,211,0.42)_0%,rgba(255,226,128,0.18)_38%,transparent_72%)]
          blur-[80px]
        "
        animate={{
          scale: [0.92, 1.07, 0.92],
          opacity: [0.65, 1, 0.65],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary glow */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          bottom-[-25%] right-[-12%] z-[1]
          h-[700px] w-[700px]
          rounded-full
          bg-[radial-gradient(circle,rgba(255,209,82,0.3),transparent_68%)]
          blur-[90px]
        "
        animate={{
          scale: [1, 1.12, 1],
          x: [0, -30, 0],
          opacity: [0.45, 0.75, 0.45],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(56, 29, 0, 0.55) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(56, 29, 0, 0.55) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Fine grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 248, 213, 0.8) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(255, 248, 213, 0.8) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "18px 18px",
        }}
      />

      {/* Deep black vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          backgroundImage: `
            radial-gradient(
              ellipse at center,
              transparent 12%,
              rgba(0, 0, 0, 0.05) 35%,
              rgba(0, 0, 0, 0.24) 65%,
              rgba(0, 0, 0, 0.72) 100%
            )
          `,
        }}
      />

      {/* Black top and bottom falloff */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.3)_0%,transparent_22%,transparent_70%,rgba(0,0,0,0.56)_100%)]" />

      {/* Fine golden edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-px bg-gradient-to-r from-transparent via-[#fff0ad]/75 to-transparent" />

      {/* Cards */}
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 border-l border-white/15 md:grid-cols-2">
          {people.map((person, index) => (
            <div
              key={person.name}
              className="
                border-b border-r border-white/15
                p-3
                md:border-b-0
                md:p-6
              "
            >
              <PersonCard person={person} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
