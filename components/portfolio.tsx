"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

import { ProjectDialog } from "./project-dialog";
import { projects } from "@/lib/project-data";
import type { Project } from "@/lib/types";

const swipeConfidenceThreshold = 7000;

function swipePower(offset: number, velocity: number) {
  return Math.abs(offset) * velocity;
}

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const previousIndex = (activeIndex - 1 + projects.length) % projects.length;

  const nextIndex = (activeIndex + 1) % projects.length;

  const activeProject = projects[activeIndex];
  const previousProject = projects[previousIndex];
  const nextProject = projects[nextIndex];

  const changeProject = useCallback((newDirection: number) => {
    setDirection(newDirection);

    setActiveIndex((currentIndex) => {
      if (newDirection > 0) {
        return (currentIndex + 1) % projects.length;
      }

      return (currentIndex - 1 + projects.length) % projects.length;
    });
  }, []);

  const goToProject = useCallback(
    (index: number) => {
      if (index === activeIndex) {
        return;
      }

      setDirection(index > activeIndex ? 1 : -1);

      setActiveIndex(index);
    },
    [activeIndex],
  );

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const swipe = swipePower(info.offset.x, info.velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
      changeProject(1);
    } else if (swipe > swipeConfidenceThreshold) {
      changeProject(-1);
    }
  };

  const handleArrowClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    newDirection: number,
  ) => {
    event.stopPropagation();
    changeProject(newDirection);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isDialogOpen) {
        return;
      }

      if (event.key === "ArrowRight") {
        changeProject(1);
      }

      if (event.key === "ArrowLeft") {
        changeProject(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [changeProject, isDialogOpen]);

  return (
    <>
      <section
        id="work"
        className="
          relative w-full overflow-hidden
          bg-black text-[#f4efe5]
        "
      >
        {/* Subtle background atmosphere */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute left-1/2 top-1/2
            h-[650px] w-[900px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#d9a52e]/[0.025]
            blur-[150px]
          "
        />

        <div className="relative mx-auto w-full max-w-[1600px]">
          <div
            className="
              relative flex
              min-h-[520px]
              items-center justify-center
              py-8
              md:min-h-[690px]
              md:py-10
              lg:min-h-[740px]
            "
          >
            {/* Previous project preview */}
            <motion.button
              key={`previous-${previousProject.id}`}
              type="button"
              aria-label={`Show previous project: ${previousProject.title}`}
              onClick={() => changeProject(-1)}
              initial={{
                opacity: 0,
                x: -30,
              }}
              animate={{
                opacity: 0.55,
                x: 0,
                scale: 1,
              }}
              whileHover={{
                opacity: 1,
                x: 180,
                scale: 1.045,
                zIndex: 40,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                group absolute
                left-[-34%] top-1/2 z-10
                hidden h-[440px] w-[54%]
                -translate-y-1/2
                overflow-hidden
                rounded-[26px]
                border border-white/[0.07]
                bg-[#0b0b0b]
                text-left outline-none
                shadow-[0_30px_100px_rgba(0,0,0,0.55)]
                hover:border-[#d9a52e]/25
                hover:shadow-[0_45px_150px_rgba(0,0,0,0.9)]
                focus-visible:ring-1
                focus-visible:ring-[#d9a52e]/70
                md:block
                lg:left-[-25%]
                lg:h-[540px]
                lg:w-[49%]
                xl:left-[-20%]
              "
            >
              <img
                src={previousProject.imageUrl}
                alt={previousProject.title}
                draggable={false}
                className="
                  h-full w-full object-cover
                  grayscale-[35%]
                  transition duration-[1200ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:scale-[1.035]
                  group-hover:grayscale-0
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-black/42
                  transition-colors duration-700
                  group-hover:bg-black/10
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-gradient-to-r
                  from-black/75
                  via-black/5
                  to-transparent
                  transition-opacity duration-700
                  group-hover:opacity-50
                "
              />

              <div
                className="
                  absolute bottom-8 right-8
                  translate-x-4 text-right
                  opacity-0
                  transition-all duration-500
                  group-hover:translate-x-0
                  group-hover:opacity-100
                "
              >
                <p
                  className="
                    text-[9px] uppercase
                    tracking-[0.3em]
                    text-[#e2bb55]
                  "
                >
                  Previous
                </p>

                <p
                  className="
                    mt-2 max-w-[240px]
                    text-xl font-light
                    leading-tight text-white
                  "
                >
                  {previousProject.title}
                </p>
              </div>
            </motion.button>

            {/* Next project preview */}
            <motion.button
              key={`next-${nextProject.id}`}
              type="button"
              aria-label={`Show next project: ${nextProject.title}`}
              onClick={() => changeProject(1)}
              initial={{
                opacity: 0,
                x: 30,
              }}
              animate={{
                opacity: 0.55,
                x: 0,
                scale: 1,
              }}
              whileHover={{
                opacity: 1,
                x: -180,
                scale: 1.045,
                zIndex: 40,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                group absolute
                right-[-34%] top-1/2 z-10
                hidden h-[440px] w-[54%]
                -translate-y-1/2
                overflow-hidden
                rounded-[26px]
                border border-white/[0.07]
                bg-[#0b0b0b]
                text-left outline-none
                shadow-[0_30px_100px_rgba(0,0,0,0.55)]
                hover:border-[#d9a52e]/25
                hover:shadow-[0_45px_150px_rgba(0,0,0,0.9)]
                focus-visible:ring-1
                focus-visible:ring-[#d9a52e]/70
                md:block
                lg:right-[-25%]
                lg:h-[540px]
                lg:w-[49%]
                xl:right-[-20%]
              "
            >
              <img
                src={nextProject.imageUrl}
                alt={nextProject.title}
                draggable={false}
                className="
                  h-full w-full object-cover
                  grayscale-[35%]
                  transition duration-[1200ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:scale-[1.035]
                  group-hover:grayscale-0
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-black/42
                  transition-colors duration-700
                  group-hover:bg-black/10
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-gradient-to-l
                  from-black/75
                  via-black/5
                  to-transparent
                  transition-opacity duration-700
                  group-hover:opacity-50
                "
              />

              <div
                className="
                  absolute bottom-8 left-8
                  -translate-x-4
                  opacity-0
                  transition-all duration-500
                  group-hover:translate-x-0
                  group-hover:opacity-100
                "
              >
                <p
                  className="
                    text-[9px] uppercase
                    tracking-[0.3em]
                    text-[#e2bb55]
                  "
                >
                  Next
                </p>

                <p
                  className="
                    mt-2 max-w-[240px]
                    text-xl font-light
                    leading-tight text-white
                  "
                >
                  {nextProject.title}
                </p>
              </div>
            </motion.button>

            {/* Active project */}
            <div
              className="
                relative z-20
                w-[92%] max-w-5xl
                md:w-[68%]
                lg:w-[62%]
              "
            >
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.article
                  key={activeProject.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 90 : -90,
                    scale: 0.985,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -90 : 90,
                    scale: 0.985,
                  }}
                  transition={{
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  drag="x"
                  dragConstraints={{
                    left: 0,
                    right: 0,
                  }}
                  dragElastic={0.1}
                  onDragEnd={handleDragEnd}
                  onClick={() => handleProjectClick(activeProject)}
                  className="
                    group relative
                    cursor-grab
                    overflow-hidden
                    rounded-[24px]
                    border border-white/[0.1]
                    bg-[#0b0b0b]
                    shadow-[0_40px_130px_rgba(0,0,0,0.8)]
                    active:cursor-grabbing
                    md:rounded-[30px]
                  "
                >
                  <div
                    className="
                      relative h-[460px]
                      overflow-hidden
                      sm:h-[520px]
                      md:h-[650px]
                    "
                  >
                    <motion.img
                      src={activeProject.imageUrl}
                      alt={activeProject.title}
                      draggable={false}
                      className="h-full w-full object-cover"
                      whileHover={{
                        scale: 1.025,
                      }}
                      transition={{
                        duration: 1.2,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />

                    <div className="absolute inset-0 bg-black/5" />

                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-t
                        from-black
                        via-black/10
                        to-black/10
                      "
                    />

                    <div
                      className="
                        pointer-events-none
                        absolute inset-0
                        bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.32)_100%)]
                      "
                    />

                    {/* Counter */}
                    <div
                      className="
                        absolute left-5 top-5 z-30
                        rounded-full
                        border border-white/15
                        bg-black/25
                        px-4 py-2
                        text-[9px] uppercase
                        tracking-[0.3em]
                        text-white/70
                        shadow-[0_8px_30px_rgba(0,0,0,0.2)]
                        backdrop-blur-xl
                        md:left-8 md:top-8
                        md:text-[10px]
                      "
                    >
                      {String(activeIndex + 1).padStart(2, "0")}

                      <span className="mx-2 text-white/25">/</span>

                      {String(projects.length).padStart(2, "0")}
                    </div>

                    {/* Glass previous arrow */}
                    <motion.button
                      type="button"
                      aria-label={`Previous project: ${previousProject.title}`}
                      onClick={(event) => handleArrowClick(event, -1)}
                      whileHover={{
                        scale: 1.08,
                        x: -2,
                      }}
                      whileTap={{
                        scale: 0.94,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="
                        absolute left-4 top-1/2 z-40
                        flex h-11 w-11
                        -translate-y-1/2
                        items-center justify-center
                        rounded-full
                        border border-white/20
                        bg-white/[0.09]
                        text-xl text-white/80
                        shadow-[0_12px_40px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)]
                        backdrop-blur-xl
                        transition-colors duration-300
                        hover:border-white/35
                        hover:bg-white/[0.16]
                        hover:text-white
                        focus:outline-none
                        focus-visible:ring-1
                        focus-visible:ring-white/70
                        md:left-7
                        md:h-14 md:w-14
                        md:text-2xl
                      "
                    >
                      <span className="-translate-y-[1px]">←</span>
                    </motion.button>

                    {/* Glass next arrow */}
                    <motion.button
                      type="button"
                      aria-label={`Next project: ${nextProject.title}`}
                      onClick={(event) => handleArrowClick(event, 1)}
                      whileHover={{
                        scale: 1.08,
                        x: 2,
                      }}
                      whileTap={{
                        scale: 0.94,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="
                        absolute right-4 top-1/2 z-40
                        flex h-11 w-11
                        -translate-y-1/2
                        items-center justify-center
                        rounded-full
                        border border-white/20
                        bg-white/[0.09]
                        text-xl text-white/80
                        shadow-[0_12px_40px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)]
                        backdrop-blur-xl
                        transition-colors duration-300
                        hover:border-white/35
                        hover:bg-white/[0.16]
                        hover:text-white
                        focus:outline-none
                        focus-visible:ring-1
                        focus-visible:ring-white/70
                        md:right-7
                        md:h-14 md:w-14
                        md:text-2xl
                      "
                    >
                      <span className="-translate-y-[1px]">→</span>
                    </motion.button>

                    {/* Project details */}
                    <motion.div
                      className="
                        pointer-events-none
                        absolute inset-x-0
                        bottom-0 z-20
                        p-6 md:p-10
                      "
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.2,
                        duration: 0.7,
                      }}
                    >
                      <div
                        className="
                          flex flex-col gap-7
                          md:flex-row
                          md:items-end
                          md:justify-between
                        "
                      >
                        <div>
                          <p
                            className="
                              mb-4 text-[9px]
                              uppercase
                              tracking-[0.32em]
                              text-[#e2bb55]
                              md:text-[11px]
                            "
                          >
                            {activeProject.location}

                            <span className="mx-3 text-white/25">·</span>

                            {activeProject.year}
                          </p>

                          <h3
                            className="
                              max-w-3xl
                              text-4xl font-light
                              leading-[0.95]
                              tracking-[-0.03em]
                              text-white
                              md:text-6xl
                              lg:text-7xl
                            "
                          >
                            {activeProject.title}
                          </h3>

                          {activeProject.subtitle && (
                            <p
                              className="
                                mt-4 max-w-xl
                                text-sm font-light
                                italic tracking-wide
                                text-white/55
                                md:text-lg
                              "
                            >
                              {activeProject.subtitle}
                            </p>
                          )}
                        </div>

                        <div
                          className="
                            flex shrink-0
                            items-center gap-3
                            text-[9px]
                            uppercase
                            tracking-[0.3em]
                            text-white/45
                            transition-colors
                            duration-500
                            group-hover:text-[#e2bb55]
                            md:text-[10px]
                          "
                        >
                          View project
                          <span
                            className="
                              text-base
                              transition-transform
                              duration-500
                              group-hover:translate-x-1
                              group-hover:-translate-y-1
                            "
                          >
                            ↗
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.article>
              </AnimatePresence>

              {/* Pagination inside the image */}
              <div
                className="
                  absolute bottom-5 left-1/2 z-40
                  flex -translate-x-1/2
                  items-center gap-2
                  rounded-full
                  border border-white/15
                  bg-black/20
                  px-4 py-2
                  shadow-[0_10px_35px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]
                  backdrop-blur-xl
                  md:bottom-7
                "
              >
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-label={`View ${project.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      goToProject(index);
                    }}
                    className="
                        relative flex h-4
                        items-center justify-center
                      "
                  >
                    <motion.span
                      className="
                          block h-px
                          rounded-full
                          bg-white
                        "
                      animate={{
                        width: index === activeIndex ? 30 : 8,
                        opacity: index === activeIndex ? 0.9 : 0.28,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          project={selectedProject}
        />
      )}
    </>
  );
}
