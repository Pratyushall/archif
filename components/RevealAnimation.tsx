"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";

interface RevealAnimationProps {
  onComplete: () => void;
}

interface CosmicParticle {
  id: number;
  angle: number;
  distance: number;
  size: number;
  delay: number;
  opacity: number;
  tone: "gold" | "white" | "amber";
}

function createParticles(count: number): CosmicParticle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    angle: Math.random() * Math.PI * 2,
    distance: 160 + Math.random() * 620,
    size: 1 + Math.random() * 4.5,
    delay: Math.random() * 0.28,
    opacity: 0.35 + Math.random() * 0.65,
    tone:
      Math.random() > 0.72 ? "white" : Math.random() > 0.48 ? "amber" : "gold",
  }));
}

function particleBackground(tone: CosmicParticle["tone"]) {
  if (tone === "white") {
    return "radial-gradient(circle, #ffffff 0%, #fff8db 38%, rgba(255,255,255,0) 72%)";
  }

  if (tone === "amber") {
    return "radial-gradient(circle, #fff1b0 0%, #e8a72e 42%, rgba(232,167,46,0) 74%)";
  }

  return "radial-gradient(circle, #fff9d6 0%, #d9a52e 46%, rgba(217,165,46,0) 74%)";
}

export default function RevealAnimation({ onComplete }: RevealAnimationProps) {
  const rootRef = useRef<HTMLElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const nebulaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Array<HTMLSpanElement | null>>([]);

  const particles = useMemo(() => createParticles(130), []);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const context = gsap.context(() => {
      const particleElements = particlesRef.current.filter(
        (particle): particle is HTMLSpanElement => particle !== null,
      );

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        onComplete,
      });

      /*
       * Initial positions:
       * dust begins scattered around the centre,
       * then gravity pulls everything inward.
       */
      particleElements.forEach((particle, index) => {
        const data = particles[index];

        const startingRadius = 60 + Math.random() * 260;
        const startX = Math.cos(data.angle) * startingRadius;
        const startY = Math.sin(data.angle) * startingRadius;

        gsap.set(particle, {
          x: startX,
          y: startY,
          scale: 0.3 + Math.random() * 0.7,
          opacity: 0,
        });
      });

      gsap.set(coreRef.current, {
        scale: 0.18,
        opacity: 0,
      });

      gsap.set(flashRef.current, {
        scale: 0.1,
        opacity: 0,
      });

      gsap.set(shockwaveRef.current, {
        scale: 0.05,
        opacity: 0,
      });

      gsap.set(nebulaRef.current, {
        scale: 0.35,
        opacity: 0,
        rotation: -8,
      });

      gsap.set(titleRef.current, {
        opacity: 0,
        y: 18,
        filter: "blur(12px)",
      });

      timeline
        /*
         * Dust enters quietly.
         */
        .to(particleElements, {
          opacity: (_, element) =>
            Number((element as HTMLElement).dataset.opacity ?? 0.7),
          duration: 1.2,
          stagger: {
            amount: 0.55,
            from: "random",
          },
          ease: "sine.out",
        })

        /*
         * Very slow orbital movement.
         */
        .to(
          particleElements,
          {
            rotation: 28,
            x: (index) => {
              const data = particles[index];
              const radius = 45 + Math.random() * 180;
              return Math.cos(data.angle + 0.45) * radius;
            },
            y: (index) => {
              const data = particles[index];
              const radius = 45 + Math.random() * 180;
              return Math.sin(data.angle + 0.45) * radius;
            },
            duration: 1.15,
            ease: "sine.inOut",
          },
          "-=0.5",
        )

        /*
         * Gravity collapse.
         */
        .to(particleElements, {
          x: 0,
          y: 0,
          scale: 0.12,
          opacity: 0.92,
          duration: 0.72,
          stagger: {
            amount: 0.22,
            from: "edges",
          },
          ease: "power4.in",
        })

        .to(
          coreRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.48,
            ease: "power4.in",
          },
          "-=0.56",
        )

        /*
         * Brief stillness before creation.
         */
        .to({}, { duration: 0.14 })

        /*
         * Supernova flash.
         */
        .to(flashRef.current, {
          opacity: 0.95,
          scale: 3.8,
          duration: 0.22,
          ease: "power4.out",
        })

        .to(
          coreRef.current,
          {
            scale: 8,
            opacity: 0,
            duration: 0.72,
            ease: "expo.out",
          },
          "-=0.12",
        )

        .to(
          nebulaRef.current,
          {
            opacity: 0.82,
            scale: 1.3,
            rotation: 7,
            duration: 1.45,
            ease: "expo.out",
          },
          "-=0.63",
        )

        .to(
          shockwaveRef.current,
          {
            opacity: 0.85,
            scale: 5.6,
            duration: 1.25,
            ease: "expo.out",
          },
          "-=1.36",
        )

        /*
         * Dust explodes outward.
         */
        .to(
          particleElements,
          {
            x: (index) =>
              Math.cos(particles[index].angle) * particles[index].distance,
            y: (index) =>
              Math.sin(particles[index].angle) * particles[index].distance,
            scale: (index) => 0.35 + particles[index].size * 0.28,
            opacity: (index) => particles[index].opacity,
            duration: 1.5,
            delay: (index) => particles[index].delay,
            ease: "expo.out",
          },
          "-=1.4",
        )

        /*
         * Flash settles.
         */
        .to(
          flashRef.current,
          {
            opacity: 0,
            scale: 6,
            duration: 1,
            ease: "power2.out",
          },
          "-=1.22",
        )

        .to(
          shockwaveRef.current,
          {
            opacity: 0,
            scale: 7,
            duration: 0.95,
          },
          "-=0.92",
        )

        /*
         * Brand emerges from the remaining universe.
         */
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.15,
            ease: "power3.out",
          },
          "-=0.54",
        )

        /*
         * Particles drift and disappear.
         */
        .to(
          particleElements,
          {
            x: "+=20",
            y: "-=12",
            opacity: 0,
            scale: 0,
            duration: 1.35,
            stagger: {
              amount: 0.35,
              from: "random",
            },
            ease: "sine.in",
          },
          "+=0.36",
        )

        .to(
          nebulaRef.current,
          {
            opacity: 0,
            scale: 1.65,
            filter: "blur(46px)",
            duration: 1.15,
          },
          "-=1.1",
        )

        .to(
          titleRef.current,
          {
            opacity: 0,
            y: -8,
            filter: "blur(8px)",
            duration: 0.72,
          },
          "-=0.42",
        )

        /*
         * Reveal homepage beneath.
         */
        .to(root, {
          opacity: 0,
          duration: 0.9,
          ease: "power2.inOut",
        });
    }, root);

    return () => {
      context.revert();
    };
  }, [onComplete, particles]);

  return (
    <section
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex h-screen w-screen items-center justify-center overflow-hidden bg-black"
    >
      {/* Deep-space atmosphere */}
      <div className="absolute inset-0 universe-background" />

      {/* Soft nebula body */}
      <div
        ref={nebulaRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full nebula"
      />

      {/* Central flash */}
      <div
        ref={flashRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[24vmin] w-[24vmin] -translate-x-1/2 -translate-y-1/2 rounded-full supernova-flash"
      />

      {/* Expanding shockwave */}
      <div
        ref={shockwaveRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[16vmin] w-[16vmin] -translate-x-1/2 -translate-y-1/2 rounded-full shockwave"
      />

      {/* Star dust */}
      <div className="pointer-events-none absolute left-1/2 top-1/2">
        {particles.map((particle, index) => (
          <span
            key={particle.id}
            ref={(element) => {
              particlesRef.current[index] = element;
            }}
            data-opacity={particle.opacity}
            className="cosmic-particle absolute left-0 top-0 block rounded-full"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: particleBackground(particle.tone),
            }}
          />
        ))}
      </div>

      {/* Singular point before the explosion */}
      <div
        ref={coreRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full cosmic-core"
      />

      {/* Brand */}
      <div ref={titleRef} className="relative z-10 px-6 text-center">
        <h1 className="font-serif text-4xl font-normal tracking-[0.22em] text-[#f7e8b7] sm:text-6xl">
          ARCHIDIUS
        </h1>

        <p className="mt-4 text-xs font-light uppercase tracking-[0.46em] text-white/55 sm:text-sm">
          The Valor of Space
        </p>
      </div>

      {/* Very light film grain */}
      <div className="pointer-events-none absolute inset-0 grain" />

      <style jsx>{`
        .universe-background {
          background:
            radial-gradient(
              circle at 50% 48%,
              rgba(217, 165, 46, 0.07),
              transparent 25%
            ),
            radial-gradient(
              circle at 30% 70%,
              rgba(79, 55, 104, 0.09),
              transparent 35%
            ),
            radial-gradient(
              circle at 72% 32%,
              rgba(42, 65, 102, 0.1),
              transparent 32%
            ),
            #000;
        }

        .cosmic-core {
          background: #fff8d8;
          box-shadow:
            0 0 8px rgba(255, 255, 255, 1),
            0 0 22px rgba(255, 226, 140, 0.96),
            0 0 60px rgba(217, 165, 46, 0.78),
            0 0 130px rgba(217, 165, 46, 0.36);
        }

        .cosmic-particle {
          will-change: transform, opacity;
          box-shadow:
            0 0 6px rgba(255, 255, 255, 0.7),
            0 0 14px rgba(217, 165, 46, 0.36);
        }

        .supernova-flash {
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 1) 0%,
            rgba(255, 247, 211, 0.94) 14%,
            rgba(255, 210, 105, 0.58) 38%,
            rgba(217, 165, 46, 0.15) 63%,
            transparent 74%
          );
          filter: blur(3px);
          mix-blend-mode: screen;
        }

        .shockwave {
          border: 1px solid rgba(255, 231, 170, 0.82);
          box-shadow:
            0 0 18px rgba(255, 231, 170, 0.5),
            inset 0 0 20px rgba(217, 165, 46, 0.18);
          filter: blur(0.6px);
        }

        .nebula {
          background:
            radial-gradient(
              ellipse at 42% 48%,
              rgba(255, 224, 143, 0.3) 0%,
              rgba(217, 165, 46, 0.14) 22%,
              transparent 52%
            ),
            radial-gradient(
              ellipse at 62% 38%,
              rgba(100, 111, 158, 0.26) 0%,
              rgba(61, 54, 90, 0.16) 35%,
              transparent 62%
            ),
            radial-gradient(
              ellipse at 52% 63%,
              rgba(122, 75, 53, 0.2) 0%,
              transparent 56%
            );
          filter: blur(28px);
          mix-blend-mode: screen;
        }

        .grain {
          opacity: 0.075;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.42'/%3E%3C/svg%3E");
          mix-blend-mode: soft-light;
        }

        @media (prefers-reduced-motion: reduce) {
          .cosmic-particle,
          .cosmic-core,
          .supernova-flash,
          .shockwave,
          .nebula {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
