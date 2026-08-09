"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";

const locations = [
  {
    name: "Karimnagar",
    left: "27%",
    top: "33%",
    delay: 0.1,
    float: 2.8,
  },
  {
    name: "Srisailam",
    left: "61%",
    top: "29%",
    delay: 0.18,
    float: 3.2,
  },
  {
    name: "Hyderabad",
    left: "45%",
    top: "49%",
    delay: 0.26,
    float: 2.5,
  },
  {
    name: "Rajahmundry",
    left: "70%",
    top: "59%",
    delay: 0.34,
    float: 3,
  },
  {
    name: "South Africa",
    left: "30%",
    top: "70%",
    delay: 0.42,
    float: 2.7,
  },
] as const;

const ambientDust = [
  { left: "7%", top: "25%", size: 2, delay: 0.2, duration: 4.8 },
  { left: "14%", top: "67%", size: 1, delay: 1.4, duration: 5.2 },
  { left: "24%", top: "9%", size: 1, delay: 0.8, duration: 4.4 },
  { left: "35%", top: "91%", size: 2, delay: 2.1, duration: 5.8 },
  { left: "49%", top: "4%", size: 1, delay: 1.7, duration: 4.6 },
  { left: "62%", top: "94%", size: 1, delay: 0.5, duration: 5.4 },
  { left: "75%", top: "8%", size: 2, delay: 2.6, duration: 5 },
  { left: "86%", top: "83%", size: 1, delay: 1.1, duration: 4.7 },
  { left: "94%", top: "35%", size: 2, delay: 2.2, duration: 5.6 },
  { left: "89%", top: "57%", size: 1, delay: 0.1, duration: 4.9 },
  { left: "5%", top: "48%", size: 1, delay: 2.8, duration: 5.1 },
  { left: "54%", top: "97%", size: 2, delay: 1.9, duration: 5.5 },
] as const;

function WorldSurface() {
  const broadleafTrees = [
    [132, 232, 1],
    [168, 214, 0.82],
    [202, 246, 1.12],
    [238, 218, 0.72],
    [278, 260, 0.94],
    [716, 216, 0.9],
    [754, 239, 1.06],
    [790, 213, 0.78],
  ] as const;

  const pineTrees = [
    [286, 177, 0.82],
    [316, 161, 1.06],
    [349, 181, 0.9],
    [399, 511, 0.78],
    [432, 486, 1.02],
    [468, 508, 0.88],
  ] as const;

  const people = [
    [107, 326, 0.9],
    [252, 355, 0.82],
    [511, 373, 0.86],
    [682, 335, 0.76],
    [811, 425, 0.9],
  ] as const;

  return (
    <>
      {[0, 900].map((offset) => (
        <g key={offset} transform={`translate(${offset} 0)`}>
          {/* Ocean currents */}
          <path
            d="M25 123C92 95 159 99 221 123S357 151 432 121S578 88 651 118S790 154 875 117M17 437C91 406 153 414 225 442S359 469 431 439S574 405 653 438S794 474 882 431M41 661C116 634 178 640 250 667S384 696 456 664S603 631 677 661S809 693 868 666"
            fill="none"
            stroke="rgba(154, 225, 232, 0.2)"
            strokeLinecap="round"
            strokeWidth="7"
          />

          <path
            d="M31 150C101 125 163 131 226 154M489 145C552 119 610 123 671 149M112 590C172 565 230 571 288 595M574 566C646 538 710 547 772 573"
            fill="none"
            stroke="rgba(213, 247, 239, 0.13)"
            strokeLinecap="round"
            strokeWidth="3"
          />

          {/* Large storybook land shelf */}
          <path
            d="M49 238C70 172 139 136 218 144C275 150 318 126 373 149C420 169 430 218 407 255C388 285 357 294 355 332C353 373 323 405 278 407C235 410 210 385 171 399C123 416 70 390 51 349C35 314 35 277 49 238Z"
            fill="url(#meadow-colour)"
            stroke="rgba(230, 236, 171, 0.24)"
            strokeWidth="3"
            filter="url(#terrain-shadow)"
          />

          {/* Forest biome */}
          <path
            d="M91 210C126 170 190 162 244 179C286 192 305 224 290 258C276 290 239 303 201 294C162 284 132 311 101 286C76 266 72 234 91 210Z"
            fill="url(#forest-colour)"
          />

          {/* Golden grassland */}
          <path
            d="M82 306C120 280 170 290 207 312C241 332 274 326 307 346C288 385 250 401 207 391C166 381 138 404 99 382C73 367 64 329 82 306Z"
            fill="url(#grass-colour)"
          />

          {/* Mountain shelf */}
          <path
            d="M254 183C285 146 340 137 385 159C419 176 427 207 414 236C383 220 352 218 319 229C290 238 268 222 254 183Z"
            fill="url(#highland-colour)"
          />

          {/* Desert world */}
          <path
            d="M431 252C464 187 535 164 606 182C661 196 694 236 686 284C679 325 642 341 618 370C590 405 533 422 486 400C445 381 413 340 416 301C417 283 422 267 431 252Z"
            fill="url(#desert-colour)"
            stroke="rgba(255, 221, 147, 0.25)"
            strokeWidth="3"
            filter="url(#terrain-shadow)"
          />

          <path
            d="M439 285C479 259 519 267 552 286C583 304 625 297 664 272M447 337C483 312 522 324 555 341C590 359 624 348 655 329"
            fill="none"
            stroke="rgba(255, 235, 173, 0.3)"
            strokeLinecap="round"
            strokeWidth="7"
          />

          {/* Second green island */}
          <path
            d="M688 185C730 144 800 143 842 183C878 218 870 270 837 299C810 324 779 347 746 332C716 318 713 286 690 266C663 242 662 211 688 185Z"
            fill="url(#meadow-colour)"
            stroke="rgba(219, 239, 171, 0.24)"
            strokeWidth="3"
            filter="url(#terrain-shadow)"
          />

          {/* Southern mountain and meadow island */}
          <path
            d="M322 469C362 429 430 418 488 443C537 464 558 507 542 549C526 592 472 618 421 605C375 593 342 614 307 581C276 552 287 504 322 469Z"
            fill="url(#highland-colour)"
            stroke="rgba(214, 226, 185, 0.22)"
            strokeWidth="3"
            filter="url(#terrain-shadow)"
          />

          {/* Tiny tropical island */}
          <path
            d="M735 436C766 404 821 401 852 432C879 459 869 500 839 522C806 546 753 536 729 503C713 482 716 456 735 436Z"
            fill="url(#sand-colour)"
            stroke="rgba(255, 226, 151, 0.28)"
            strokeWidth="3"
            filter="url(#terrain-shadow)"
          />

          <path
            d="M752 446C780 424 822 427 841 451C858 474 842 502 815 511C785 520 751 504 743 478C739 466 742 455 752 446Z"
            fill="url(#tropical-colour)"
          />

          {/* Mountains */}
          <use href="#mountain" transform="translate(275 153) scale(1.18)" />
          <use href="#mountain" transform="translate(325 143) scale(0.92)" />
          <use href="#mountain" transform="translate(364 169) scale(0.75)" />
          <use href="#mountain" transform="translate(340 459) scale(1.16)" />
          <use href="#mountain" transform="translate(399 438) scale(1.34)" />
          <use href="#mountain" transform="translate(465 467) scale(0.92)" />

          {/* Forests */}
          {broadleafTrees.map(([x, y, scale], index) => (
            <use
              key={`broadleaf-${offset}-${index}`}
              href="#broadleaf-tree"
              transform={`translate(${x} ${y}) scale(${scale})`}
            />
          ))}

          {pineTrees.map(([x, y, scale], index) => (
            <use
              key={`pine-${offset}-${index}`}
              href="#pine-tree"
              transform={`translate(${x} ${y}) scale(${scale})`}
            />
          ))}

          {/* Desert details */}
          <use href="#cactus" transform="translate(484 304) scale(0.9)" />
          <use href="#cactus" transform="translate(621 264) scale(0.72)" />
          <use href="#camel" transform="translate(542 338) scale(0.9)" />

          <circle cx="610" cy="220" r="18" fill="rgba(255, 226, 132, 0.35)" />

          {/* Animals */}
          <use href="#elephant" transform="translate(184 332) scale(0.86)" />
          <use href="#deer" transform="translate(747 269) scale(0.78)" />
          <use href="#whale" transform="translate(579 519) scale(0.88)" />
          <use href="#fish" transform="translate(127 515) scale(0.72)" />
          <use href="#fish" transform="translate(684 620) scale(0.54)" />

          {/* Little people and dwellings */}
          {people.map(([x, y, scale], index) => (
            <use
              key={`person-${offset}-${index}`}
              href="#person"
              transform={`translate(${x} ${y}) scale(${scale})`}
            />
          ))}

          <use href="#hut" transform="translate(117 335) scale(0.82)" />
          <use href="#hut" transform="translate(695 281) scale(0.7)" />

          {/* Tropical island */}
          <use href="#palm-tree" transform="translate(768 440) scale(0.9)" />
          <use href="#palm-tree" transform="translate(820 454) scale(0.66)" />

          {/* Birds */}
          <use href="#birds" transform="translate(223 109) scale(1.1)" />
          <use href="#birds" transform="translate(638 142) scale(0.8)" />
        </g>
      ))}
    </>
  );
}

export function LocationChips() {
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const surfaceProgress = useMotionValue(0);
  const targetSurfaceSpeed = useMotionValue(50 / 62000);

  const smoothSurfaceSpeed = useSpring(targetSurfaceSpeed, {
    stiffness: 18,
    damping: 20,
    mass: 0.9,
  });

  const springX = useSpring(pointerX, {
    stiffness: 90,
    damping: 24,
    mass: 0.6,
  });

  const springY = useSpring(pointerY, {
    stiffness: 90,
    damping: 24,
    mass: 0.6,
  });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);

  const surfaceX = useTransform(surfaceProgress, (progress) => `${-progress}%`);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    const safeDelta = Math.min(delta, 64);

    const nextProgress =
      (surfaceProgress.get() + safeDelta * smoothSurfaceSpeed.get()) % 50;

    surfaceProgress.set(nextProgress);
  });

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const handlePointerEnter = () => {
    if (prefersReducedMotion) return;

    targetSurfaceSpeed.set(50 / 15000);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);

    targetSurfaceSpeed.set(50 / 62000);
  };

  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden bg-[#020405] text-[#f4efe5]">
      <Image
        src="/images/location-bg.jpg"
        alt=""
        fill
        priority={false}
        sizes="100vw"
        className="object-cover object-center opacity-30"
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.72)_30%,rgba(0,0,0,0.78)_74%,#000_100%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(24,102,125,0.18)_0%,rgba(15,54,67,0.07)_30%,transparent_62%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.32)_58%,rgba(0,0,0,0.9)_100%)]" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-[80vw] max-h-[1050px] w-[80vw] max-w-[1050px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(54,166,188,0.1)_0%,rgba(28,101,129,0.05)_34%,rgba(195,133,55,0.025)_55%,transparent_72%)] blur-[70px]"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [0.94, 1.05, 0.94],
                opacity: [0.55, 0.9, 0.55],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col items-center px-4 pb-16 pt-20 sm:px-6 md:px-10 md:pb-24 md:pt-28">
        <motion.header
          initial={{
            opacity: 0,
            y: 32,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          viewport={{
            once: true,
            amount: 0.45,
          }}
          className="relative z-40 mx-auto mb-[-1.5rem] w-full text-center md:mb-[-3.25rem]"
        >
          <h2
            className="mx-auto max-w-[1450px] text-[clamp(4rem,10.5vw,10rem)] leading-[0.76] tracking-[-0.045em] text-[#f4efe5]"
            style={{
              fontFamily: "Julia, serif",
              textShadow:
                "0 1px 0 rgba(255,255,255,0.12), 0 18px 80px rgba(0,0,0,0.75)",
            }}
          >
            <span className="block">The Archidius Archive</span>

            <span className="relative inline-block">
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-[0.12em] left-[8%] h-px w-[84%] origin-left bg-gradient-to-r from-transparent via-[#d9a52e]/65 to-transparent"
                initial={{
                  scaleX: 0,
                  opacity: 0,
                }}
                whileInView={{
                  scaleX: 1,
                  opacity: 1,
                }}
                transition={{
                  duration: 1.2,
                  delay: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{
                  once: true,
                }}
              />
            </span>
          </h2>
        </motion.header>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.88,
            y: 48,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 1.35,
            delay: 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="group/globe relative aspect-square w-[96vw] max-w-[880px] sm:w-[88vw] md:w-[76vw] lg:w-[68vw] xl:w-[60vw]"
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onFocusCapture={handlePointerEnter}
          onBlurCapture={handlePointerLeave}
          whileHover={
            prefersReducedMotion
              ? undefined
              : {
                  scale: 1.012,
                  transition: {
                    type: "spring",
                    stiffness: 85,
                    damping: 20,
                  },
                }
          }
          style={{
            perspective: 1200,
          }}
        >
          {ambientDust.map((particle, index) => (
            <motion.span
              key={index}
              aria-hidden="true"
              className="pointer-events-none absolute z-0 rounded-full bg-[#d9eaea] shadow-[0_0_8px_rgba(211,240,239,0.75)]"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
              }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: [0.08, 0.8, 0.08],
                      scale: [0.6, 1.5, 0.6],
                      y: [0, -8, 0],
                    }
              }
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-8%] z-0 rounded-full bg-[radial-gradient(circle,rgba(67,185,209,0.15)_0%,rgba(34,113,145,0.08)_39%,rgba(202,145,69,0.04)_58%,transparent_73%)] blur-[38px]"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [0.97, 1.04, 0.97],
                    opacity: [0.62, 1, 0.62],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[1.5%] z-0 rounded-full border border-[#8fe5ee]/10"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: 360,
                  }
            }
            transition={{
              duration: 42,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="absolute left-1/2 top-[-4px] h-2 w-2 -translate-x-1/2 rounded-full bg-[#d9a52e]/70 shadow-[0_0_14px_rgba(217,165,46,0.85)]" />
          </motion.div>

          <motion.div
            className="absolute inset-[5%] z-10"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [-5, 5, -5],
                    rotateZ: [-0.3, 0.28, -0.3],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-full border border-white/[0.13] bg-[#06364a] shadow-[0_0_30px_rgba(77,192,213,0.25),0_0_100px_rgba(23,111,148,0.2),0_50px_140px_rgba(0,0,0,0.9),inset_22px_18px_55px_rgba(157,237,235,0.16),inset_-70px_-45px_110px_rgba(0,0,0,0.88)]">
              {/* Ocean base */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_23%,#2988a4_0%,#126783_22%,#0b526e_49%,#073a51_72%,#031a27_100%)]" />

              {/* Moving illustrated world */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 1800 900"
                preserveAspectRatio="none"
                className="absolute inset-y-0 left-0 h-full w-[200%]"
                style={{
                  x: surfaceX,
                }}
              >
                <defs>
                  <linearGradient
                    id="meadow-colour"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#8eaa5f" />
                    <stop offset="48%" stopColor="#66874e" />
                    <stop offset="100%" stopColor="#45663d" />
                  </linearGradient>

                  <linearGradient
                    id="forest-colour"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#3d764d" />
                    <stop offset="100%" stopColor="#173d35" />
                  </linearGradient>

                  <linearGradient id="grass-colour" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#b7a55b" />
                    <stop offset="100%" stopColor="#758349" />
                  </linearGradient>

                  <linearGradient
                    id="desert-colour"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#d4a765" />
                    <stop offset="55%" stopColor="#b77d4b" />
                    <stop offset="100%" stopColor="#76533b" />
                  </linearGradient>

                  <linearGradient
                    id="highland-colour"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#839477" />
                    <stop offset="50%" stopColor="#5d7462" />
                    <stop offset="100%" stopColor="#3b514a" />
                  </linearGradient>

                  <linearGradient id="sand-colour" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#e1c477" />
                    <stop offset="100%" stopColor="#a87a49" />
                  </linearGradient>

                  <linearGradient
                    id="tropical-colour"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#7fad55" />
                    <stop offset="100%" stopColor="#326347" />
                  </linearGradient>

                  <filter
                    id="terrain-shadow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="8"
                      floodColor="#00131a"
                      floodOpacity="0.55"
                      stdDeviation="8"
                    />
                  </filter>

                  {/* Tree */}
                  <g id="broadleaf-tree">
                    <path
                      d="M17 26V48M10 48H24"
                      fill="none"
                      stroke="#573c2a"
                      strokeLinecap="round"
                      strokeWidth="6"
                    />

                    <circle cx="17" cy="18" r="15" fill="#2c6643" />
                    <circle cx="8" cy="23" r="9" fill="#3d7c4c" />
                    <circle cx="27" cy="23" r="10" fill="#487f4b" />

                    <circle
                      cx="12"
                      cy="13"
                      r="5"
                      fill="rgba(188, 219, 119, 0.55)"
                    />
                  </g>

                  {/* Pine */}
                  <g id="pine-tree">
                    <path
                      d="M14 24V54"
                      stroke="#503a2b"
                      strokeLinecap="round"
                      strokeWidth="5"
                    />

                    <path d="M14 0L0 25H28L14 0Z" fill="#275846" />
                    <path d="M14 12L-3 39H31L14 12Z" fill="#326b50" />

                    <path
                      d="M14 5L7 18H21L14 5Z"
                      fill="rgba(155, 199, 112, 0.55)"
                    />
                  </g>

                  {/* Mountain */}
                  <g id="mountain">
                    <path d="M0 66L37 4L76 66H0Z" fill="#4e5d59" />

                    <path
                      d="M28 20L37 4L49 24L41 20L36 30L31 21L28 20Z"
                      fill="#e5e6d6"
                    />

                    <path d="M31 66L59 23L88 66H31Z" fill="#66736d" />

                    <path
                      d="M52 34L59 23L69 38L62 35L58 42L52 34Z"
                      fill="#d8ddd2"
                    />
                  </g>

                  {/* Cactus */}
                  <g id="cactus">
                    <path
                      d="M15 45V5M15 23C6 23 5 17 5 12M15 31C25 31 26 24 26 19"
                      fill="none"
                      stroke="#4f7545"
                      strokeLinecap="round"
                      strokeWidth="8"
                    />

                    <path
                      d="M10 47H21"
                      stroke="#594332"
                      strokeLinecap="round"
                      strokeWidth="4"
                    />
                  </g>

                  {/* Camel */}
                  <g id="camel" fill="#75523a">
                    <path d="M7 27C14 13 23 15 30 24C38 11 51 11 57 26L66 28L63 40H14C4 40 0 35 7 27Z" />
                    <path d="M58 25L63 8L72 5L77 11L70 17L68 32Z" />
                    <path d="M16 37L13 58H20L24 38M53 37L56 58H63L61 36" />
                  </g>

                  {/* Elephant */}
                  <g id="elephant">
                    <ellipse cx="30" cy="25" rx="25" ry="18" fill="#6f7b78" />

                    <circle cx="55" cy="24" r="13" fill="#788582" />

                    <path
                      d="M63 28C70 40 67 50 61 54"
                      fill="none"
                      stroke="#788582"
                      strokeLinecap="round"
                      strokeWidth="7"
                    />

                    <path
                      d="M12 37V55M26 39V56M43 38V55"
                      stroke="#596562"
                      strokeLinecap="round"
                      strokeWidth="7"
                    />

                    <circle cx="59" cy="21" r="2" fill="#152522" />
                  </g>

                  {/* Deer */}
                  <g id="deer" fill="#9a7547">
                    <ellipse cx="27" cy="27" rx="23" ry="14" />
                    <path d="M42 25L49 8L58 11L55 30Z" />
                    <circle cx="55" cy="9" r="8" />

                    <path
                      d="M53 3L49 -7M56 2L62 -7M10 35L8 55M25 38L24 57M40 35L44 55"
                      fill="none"
                      stroke="#7d5c39"
                      strokeLinecap="round"
                      strokeWidth="5"
                    />

                    <circle cx="58" cy="7" r="1.7" fill="#17211c" />
                  </g>

                  {/* Whale */}
                  <g id="whale">
                    <path
                      d="M3 23C18 4 58 1 78 18C88 27 83 39 68 41C46 45 16 41 3 23Z"
                      fill="#4f8391"
                    />

                    <path d="M75 19L94 7L91 27L77 32Z" fill="#477887" />
                    <path d="M31 40L42 52L53 39Z" fill="#416f7d" />
                    <circle cx="17" cy="21" r="2" fill="#d9f1ed" />
                  </g>

                  {/* Fish */}
                  <g id="fish">
                    <ellipse cx="20" cy="12" rx="18" ry="11" fill="#d29a55" />

                    <path d="M36 12L53 1V23L36 12Z" fill="#b77749" />
                    <circle cx="10" cy="9" r="2" fill="#1c2d2d" />
                  </g>

                  {/* Person */}
                  <g id="person">
                    <circle cx="8" cy="6" r="6" fill="#c78a65" />

                    <path
                      d="M8 14V36M8 20L-2 29M8 20L18 28M8 35L1 50M8 35L16 50"
                      fill="none"
                      stroke="#f0d79d"
                      strokeLinecap="round"
                      strokeWidth="5"
                    />
                  </g>

                  {/* Hut */}
                  <g id="hut">
                    <path d="M2 22L25 4L49 22V48H2V22Z" fill="#9c7045" />
                    <path d="M-3 23L25 0L54 23H-3Z" fill="#65472f" />

                    <rect
                      x="20"
                      y="31"
                      width="11"
                      height="17"
                      rx="2"
                      fill="#392d26"
                    />

                    <rect
                      x="7"
                      y="27"
                      width="8"
                      height="8"
                      rx="1"
                      fill="#e4c66f"
                    />
                  </g>

                  {/* Palm tree */}
                  <g id="palm-tree">
                    <path
                      d="M23 20C21 35 24 48 17 65"
                      fill="none"
                      stroke="#6a4930"
                      strokeLinecap="round"
                      strokeWidth="7"
                    />

                    <path
                      d="M22 21C5 23 1 14 0 7C12 7 20 11 24 19C22 5 31 0 40 0C39 11 34 18 25 21C39 14 48 18 54 25C43 31 33 29 24 23C14 35 4 33 -3 28C5 19 13 18 22 21Z"
                      fill="#397348"
                    />
                  </g>

                  {/* Birds */}
                  <g
                    id="birds"
                    fill="none"
                    stroke="rgba(236, 240, 213, 0.72)"
                    strokeLinecap="round"
                    strokeWidth="3"
                  >
                    <path d="M0 9C6 3 12 3 18 9C24 3 30 3 36 9" />
                    <path d="M43 18C48 13 53 13 58 18C63 13 68 13 73 18" />
                  </g>
                </defs>

                <WorldSurface />
              </motion.svg>

              {/* Clouds */}
              <motion.div
                aria-hidden="true"
                className="absolute left-[-55%] top-[18%] h-[13%] w-[72%] rotate-[-8deg] rounded-full bg-[linear-gradient(90deg,transparent,rgba(240,249,239,0.04),rgba(255,255,255,0.2),rgba(236,248,239,0.06),transparent)] blur-[13px]"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: ["0%", "245%"],
                        opacity: [0, 0.8, 0],
                      }
                }
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.div
                aria-hidden="true"
                className="absolute left-[-65%] top-[60%] h-[9%] w-[67%] rotate-[7deg] rounded-full bg-[linear-gradient(90deg,transparent,rgba(238,248,240,0.03),rgba(255,255,255,0.14),transparent)] blur-[12px]"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: ["0%", "270%"],
                        opacity: [0, 0.65, 0],
                      }
                }
                transition={{
                  duration: 24,
                  delay: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Globe grid */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16] mix-blend-screen"
              >
                <g
                  fill="none"
                  stroke="rgba(196, 235, 233, 0.38)"
                  strokeWidth="0.24"
                >
                  <ellipse cx="50" cy="50" rx="49" ry="17" />
                  <ellipse cx="50" cy="50" rx="49" ry="34" />
                  <path d="M50 1C31 17 25 34 25 50s6 33 25 49" />
                  <path d="M50 1C69 17 75 34 75 50s-6 33-25 49" />
                  <path d="M50 1v98" />
                </g>
              </svg>

              {/* Grain */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18] mix-blend-soft-light"
              >
                <filter
                  id="planet-grain"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.78"
                    numOctaves="3"
                    seed="12"
                    stitchTiles="stitch"
                  />

                  <feColorMatrix type="saturate" values="0" />
                </filter>

                <rect
                  width="100"
                  height="100"
                  fill="#ffffff"
                  filter="url(#planet-grain)"
                />
              </svg>

              {/* Sphere lighting */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_27%_20%,rgba(225,255,246,0.31)_0%,rgba(135,223,224,0.1)_17%,transparent_42%)]" />

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0.13)_0%,transparent_29%,transparent_54%,rgba(0,7,12,0.32)_76%,rgba(0,0,0,0.79)_100%)]" />

              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_26px_22px_42px_rgba(205,251,242,0.12),inset_-72px_-47px_105px_rgba(0,0,0,0.88)]" />

              <div className="pointer-events-none absolute left-[15%] top-[9%] h-[25%] w-[37%] rotate-[-28deg] rounded-[50%] bg-[radial-gradient(ellipse,rgba(235,255,250,0.18),transparent_70%)] blur-xl" />

              {/* Location chips */}
              <div className="absolute inset-0 z-30">
                {locations.map((location) => (
                  <motion.button
                    key={location.name}
                    type="button"
                    aria-label={`View projects in ${location.name}`}
                    initial={{
                      opacity: 0,
                      scale: 0.72,
                    }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                    }}
                    whileHover={{
                      scale: 1.08,
                      zIndex: 50,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    transition={{
                      opacity: {
                        duration: 0.7,
                        delay: location.delay,
                      },
                      scale: {
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                      },
                    }}
                    viewport={{
                      once: true,
                    }}
                    className="group/location absolute -translate-x-1/2 -translate-y-full whitespace-nowrap"
                    style={{
                      left: location.left,
                      top: location.top,
                    }}
                  >
                    <motion.span
                      className="flex flex-col items-center"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: [0, -location.float, 0],
                            }
                      }
                      transition={{
                        duration: 3.4 + location.delay,
                        delay: location.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <span className="relative flex items-center rounded-full border border-white/[0.19] bg-[#031116]/65 px-2.5 py-1.5 text-[6px] font-medium uppercase tracking-[0.15em] text-[#f5f1e8]/90 shadow-[0_8px_24px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-500 group-hover/location:border-[#f4c84a]/65 group-hover/location:bg-[#2d220e]/75 group-hover/location:text-[#ffe28a] group-hover/location:shadow-[0_0_18px_rgba(217,165,46,0.24),0_10px_30px_rgba(0,0,0,0.55)] sm:px-3.5 sm:py-2 sm:text-[8px] sm:tracking-[0.18em] md:px-4 md:py-2.5 md:text-[9px]">
                        <span className="mr-1.5 h-1 w-1 rounded-full bg-[#f4c84a] shadow-[0_0_8px_rgba(244,200,74,0.95)] transition-transform duration-500 group-hover/location:scale-[1.7] sm:mr-2" />

                        {location.name}
                      </span>

                      <span className="h-3 w-px bg-gradient-to-b from-[#f4c84a]/75 to-[#f4c84a]/20 transition-all duration-500 group-hover/location:h-4 sm:h-4" />

                      <span className="relative h-2 w-2 rounded-full border border-[#ffe585]/80 bg-[#d9a52e] shadow-[0_0_8px_rgba(244,200,74,0.95),0_0_20px_rgba(217,165,46,0.5)]">
                        <span className="absolute inset-[-5px] animate-ping rounded-full border border-[#f4c84a]/25 motion-reduce:animate-none" />
                      </span>
                    </motion.span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 z-40 rounded-full border border-[#a9edf1]/20 shadow-[inset_6px_3px_18px_rgba(187,248,242,0.14),0_0_35px_rgba(69,187,206,0.2)]" />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[2%] left-[13%] right-[13%] z-0 h-[11%] rounded-[50%] bg-black/90 blur-2xl"
          />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.65,
          }}
          viewport={{
            once: true,
          }}
          className="relative z-30 -mt-1 flex flex-col items-center gap-3 text-center md:-mt-3"
        >
          <p className="max-w-md text-[8px] font-light uppercase tracking-[0.34em] text-white/36 sm:text-[9px] md:text-[10px]">
            Places where space became memory
          </p>

          <span className="h-10 w-px bg-gradient-to-b from-[#d9a52e]/35 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
