"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

interface SiteRevealProps {
  onEnter: () => void;
}

interface DustParticle {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

const dustParticles: DustParticle[] = [
  { x: -32, y: -10, size: 2, delay: 0, duration: 2.8 },
  { x: 24, y: -18, size: 1.5, delay: 0.25, duration: 2.5 },
  { x: -18, y: 28, size: 1, delay: 0.5, duration: 3 },
  { x: 34, y: 12, size: 2, delay: 0.75, duration: 2.7 },
  { x: -40, y: 15, size: 1, delay: 1, duration: 3.2 },
  { x: 14, y: 36, size: 1.5, delay: 1.25, duration: 2.8 },
  { x: 42, y: -5, size: 1, delay: 1.5, duration: 2.6 },
  { x: -7, y: -39, size: 2, delay: 1.75, duration: 3.1 },
  { x: -31, y: -27, size: 1, delay: 2, duration: 2.9 },
  { x: 28, y: 29, size: 1, delay: 2.25, duration: 3.3 },
  { x: 8, y: -29, size: 1.5, delay: 0.4, duration: 2.8 },
  { x: -25, y: 4, size: 1, delay: 0.9, duration: 2.6 },
  { x: 36, y: -31, size: 1, delay: 1.4, duration: 3.1 },
  { x: -38, y: 32, size: 1.5, delay: 1.9, duration: 2.9 },
  { x: 17, y: 17, size: 1, delay: 0.65, duration: 2.5 },
  { x: -14, y: -20, size: 1.5, delay: 1.15, duration: 3 },
];

export default function SiteReveal({ onEnter }: SiteRevealProps) {
  return (
    <section className="reveal-screen">
      <Image
        src="/images/heroy.png"
        alt=""
        fill
        priority
        draggable={false}
        sizes="100vw"
        className="background-image"
      />

      <div aria-hidden="true" className="background-darkness" />

      <div aria-hidden="true" className="background-vignette" />

      <div aria-hidden="true" className="central-atmosphere" />

      <div className="logo-container">
        <Image
          src="/images/nodot.png"
          alt="Archidius"
          width={420}
          height={220}
          priority
          draggable={false}
          className="logo-image"
        />

        <div className="dot-system">
          <div aria-hidden="true" className="dust-container">
            {dustParticles.map((particle, index) => {
              const particleStyle = {
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
                "--dust-x": `${particle.x}px`,
                "--dust-y": `${particle.y}px`,
              } as CSSProperties;

              return (
                <span
                  key={index}
                  className="dust-particle"
                  style={particleStyle}
                />
              );
            })}
          </div>

          <div aria-hidden="true" className="orbit-container">
            <span className="orbit orbit-outer" />
            <span className="orbit orbit-inner" />
          </div>

          <span aria-hidden="true" className="breathing-halo" />

          <button
            type="button"
            aria-label="Enter Archidius"
            onClick={onEnter}
            className="dot-button"
          >
            <span className="golden-dot" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .reveal-screen {
          position: fixed;
          inset: 0;
          z-index: 100;
          width: 100%;
          height: 100vh;
          height: 100svh;
          overflow: hidden;
          background: #000;
        }

        .background-image {
          z-index: 0;
          pointer-events: none;
          user-select: none;
          object-fit: cover;
          object-position: center;
        }

        .background-darkness {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: rgba(0, 0, 0, 0.28);
        }

        .background-vignette {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background:
            radial-gradient(
              circle at 50% 50%,
              rgba(0, 0, 0, 0) 0%,
              rgba(0, 0, 0, 0.08) 34%,
              rgba(0, 0, 0, 0.42) 70%,
              rgba(0, 0, 0, 0.9) 100%
            ),
            linear-gradient(
              to bottom,
              rgba(0, 0, 0, 0.14),
              transparent 34%,
              rgba(0, 0, 0, 0.3)
            );
        }

        .central-atmosphere {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 3;
          width: min(900px, 100vw);
          height: min(650px, 80vh);
          pointer-events: none;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(217, 165, 46, 0.14) 0%,
            rgba(217, 165, 46, 0.05) 38%,
            transparent 72%
          );
          filter: blur(60px);
          transform: translate(-50%, -50%);
        }

        .logo-container {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 10;
          width: min(82vw, 420px);
          transform: translate(-50%, -50%);
        }

        .logo-image {
          display: block;
          width: 100%;
          height: auto;
          pointer-events: none;
          user-select: none;
        }

        .dot-system {
          position: absolute;
          top: 87%;
          left: 42%;
          z-index: 20;
          width: 1px;
          height: 1px;
          transform: translate(-50%, -50%);
        }

        .dot-button {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 30;
          display: flex;
          width: 58px;
          height: 58px;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: transparent;
          cursor: pointer;
          transform: translate(-50%, -50%);
          -webkit-tap-highlight-color: transparent;
        }

        .dot-button:focus-visible {
          outline: 1px solid rgba(255, 224, 138, 0.95);
          outline-offset: 5px;
        }

        .golden-dot {
          display: block;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 30%,
            #fff8d5 0%,
            #ffe08a 20%,
            #ffc93c 48%,
            #d99008 78%,
            #8f5500 100%
          );
          box-shadow:
            0 0 7px rgba(255, 242, 190, 1),
            0 0 18px rgba(255, 202, 60, 0.9),
            0 0 38px rgba(217, 165, 46, 0.55);
          animation: dot-breathe 2.8s cubic-bezier(0.45, 0, 0.2, 1) infinite;
          will-change: transform, filter, box-shadow;
        }

        .breathing-halo {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 12;
          width: 16px;
          height: 16px;
          pointer-events: none;
          border: 1px solid rgba(217, 165, 46, 0.75);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: halo-breathe 2.8s cubic-bezier(0.45, 0, 0.2, 1) infinite;
        }

        .orbit-container {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 11;
          width: 52px;
          height: 52px;
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: transform 400ms ease;
        }

        .orbit {
          position: absolute;
          border-radius: 50%;
          transition:
            opacity 300ms ease,
            filter 300ms ease;
        }

        .orbit-outer {
          inset: 0;
          border-top: 1px solid rgba(255, 255, 255, 0.85);
          border-right: 1px solid transparent;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          border-left: 1px solid transparent;
          animation: orbit-clockwise 5s linear infinite;
        }

        .orbit-inner {
          inset: 7px;
          border-top: 1px solid rgba(255, 255, 255, 0.24);
          border-right: 1px solid transparent;
          border-bottom: 1px solid rgba(255, 255, 255, 0.7);
          border-left: 1px solid transparent;
          animation: orbit-anticlockwise 3.8s linear infinite;
        }

        .dust-container {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 15;
          width: 1px;
          height: 1px;
          pointer-events: none;
        }

        .dust-particle {
          position: absolute;
          left: 0;
          top: 0;
          display: block;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.95);
          box-shadow:
            0 0 4px rgba(255, 255, 255, 0.9),
            0 0 8px rgba(255, 255, 255, 0.4);
          opacity: 0;
          animation-name: dust-release;
          animation-timing-function: ease-out;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }

        .dot-system:hover .golden-dot {
          animation-duration: 1.45s;
          filter: brightness(1.3);
        }

        .dot-system:hover .breathing-halo {
          animation-duration: 1.45s;
        }

        .dot-system:hover .orbit-outer {
          animation-duration: 2.2s;
          filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.65));
        }

        .dot-system:hover .orbit-inner {
          animation-duration: 1.7s;
          filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.55));
        }

        .dot-system:hover .orbit-container {
          transform: translate(-50%, -50%) scale(1.1);
        }

        .dot-system:hover .dust-particle {
          filter: brightness(1.5);
        }

        @keyframes dot-breathe {
          0%,
          100% {
            transform: scale(0.78);
            box-shadow:
              0 0 6px rgba(255, 242, 190, 0.85),
              0 0 14px rgba(255, 202, 60, 0.6),
              0 0 27px rgba(217, 165, 46, 0.35);
          }

          50% {
            transform: scale(1.3);
            box-shadow:
              0 0 10px rgba(255, 248, 215, 1),
              0 0 26px rgba(255, 202, 60, 1),
              0 0 52px rgba(217, 165, 46, 0.7);
          }
        }

        @keyframes halo-breathe {
          0%,
          100% {
            opacity: 0.1;
            transform: translate(-50%, -50%) scale(1.1);
          }

          50% {
            opacity: 0.75;
            transform: translate(-50%, -50%) scale(2.6);
          }
        }

        @keyframes orbit-clockwise {
          0% {
            opacity: 0.2;
            transform: rotate(0deg) scale(0.9);
          }

          50% {
            opacity: 0.75;
            transform: rotate(180deg) scale(1.07);
          }

          100% {
            opacity: 0.2;
            transform: rotate(360deg) scale(0.9);
          }
        }

        @keyframes orbit-anticlockwise {
          0% {
            opacity: 0.25;
            transform: rotate(360deg) scale(1.05);
          }

          50% {
            opacity: 0.7;
            transform: rotate(180deg) scale(0.9);
          }

          100% {
            opacity: 0.25;
            transform: rotate(0deg) scale(1.05);
          }
        }

        @keyframes dust-release {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.15);
          }

          12% {
            opacity: 0.95;
          }

          58% {
            opacity: 0.6;
          }

          100% {
            opacity: 0;
            transform: translate(
                calc(-50% + var(--dust-x)),
                calc(-50% + var(--dust-y))
              )
              scale(1.4);
          }
        }

        @media (max-width: 640px) {
          .logo-container {
            width: min(88vw, 390px);
          }

          .dot-button {
            width: 64px;
            height: 64px;
          }

          .orbit-container {
            width: 48px;
            height: 48px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .golden-dot,
          .breathing-halo,
          .orbit,
          .dust-particle {
            animation: none;
          }

          .golden-dot {
            transform: scale(1);
          }

          .breathing-halo {
            opacity: 0.4;
            transform: translate(-50%, -50%) scale(1.8);
          }

          .dust-particle {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
