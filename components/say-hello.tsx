"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Sparkles, X } from "lucide-react";

import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ARCHIDIUS_WHATSAPP_NUMBER = "";

const projectTypes = [
  "A home to return to",
  "A place where work can breathe",
  "Rooms waiting for a new life",
  "A landscape to belong within",
  "A fragment of the city",
  "An idea without a name yet",
];

const clarityOptions = [
  "I can almost walk through it",
  "I only know how it should feel",
  "I have gathered a few fragments",
  "It is still a quiet instinct",
];

const projectStages = [
  "It has only just found me",
  "I have begun gathering pieces",
  "I am ready to give it form",
  "It is already rising from the ground",
];

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  feeling: "",
  clarity: "",
  personality: "",
  nonNegotiable: "",
  stage: "",
  timeline: "",
  message: "",
};

type FormField = keyof typeof initialFormData;

const stepVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 34 : -34,
    filter: "blur(7px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -34 : 34,
    filter: "blur(7px)",
  }),
};

export function SayHello() {
  const [isClient, setIsClient] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState(initialFormData);

  const totalSteps = 6;

  useEffect(() => {
    setIsClient(true);
  }, []);

  const updateField = (field: FormField, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const resetDialog = () => {
    setStep(0);
    setDirection(1);
    setIsSubmitted(false);
  };

  const openForm = () => {
    resetDialog();
    setIsOpen(true);
  };

  const closeForm = () => {
    setIsOpen(false);
    window.setTimeout(resetDialog, 250);
  };

  const handleOpenChange = (open: boolean) => {
    if (open) {
      setIsOpen(true);
      return;
    }

    closeForm();
  };

  const canContinue = () => {
    switch (step) {
      case 0:
        return Boolean(formData.name.trim() && formData.email.trim());
      case 1:
        return Boolean(formData.projectType);
      case 2:
        return Boolean(formData.feeling.trim());
      case 3:
        return Boolean(formData.clarity);
      case 4:
        return Boolean(formData.stage);
      case 5:
        return Boolean(formData.message.trim());
      default:
        return false;
    }
  };

  const goNext = () => {
    if (!canContinue()) return;
    setDirection(1);
    setStep((current) => Math.min(current + 1, totalSteps - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((current) => Math.max(current - 1, 0));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if (event.key !== "Enter" || event.shiftKey || step === totalSteps - 1) {
      return;
    }

    const target = event.target as HTMLElement;
    if (target.tagName === "TEXTAREA") return;

    event.preventDefault();
    goNext();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canContinue()) return;

    const whatsappMessage = [
      "Hello Archidius,",
      "",
      "I would like to begin a conversation.",
      "",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      "",
      `Project: ${formData.projectType}`,
      `I want this place to feel: ${formData.feeling}`,
      `How clearly I see it: ${formData.clarity}`,
      `If the place were a person: ${formData.personality || "Not specified"}`,
      `What must never be compromised: ${
        formData.nonNegotiable || "Not specified"
      }`,
      `Where the dream stands today: ${formData.stage}`,
      `When I imagine walking through it: ${
        formData.timeline || "Not specified"
      }`,
      "",
      "The story:",
      formData.message,
    ].join("\n");

    const baseUrl = ARCHIDIUS_WHATSAPP_NUMBER
      ? `https://wa.me/${ARCHIDIUS_WHATSAPP_NUMBER}`
      : "https://wa.me/";

    const whatsappUrl = `${baseUrl}?text=${encodeURIComponent(whatsappMessage)}`;

    setIsSubmitted(true);

    window.setTimeout(() => {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }, 900);

    window.setTimeout(() => {
      setFormData(initialFormData);
      setIsOpen(false);
      resetDialog();
    }, 2200);
  };

  return (
    <>
      <section
        id="contact"
        className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-[#030303] px-6 py-28 md:px-10 md:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 bg-[#030303]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 48%, rgba(206,153,43,0.13) 0%, rgba(118,76,15,0.055) 28%, transparent 62%)",
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(88vw,820px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.045]"
          animate={{ rotate: 360 }}
          transition={{ duration: 58, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-[-4px] h-2 w-2 -translate-x-1/2 rounded-full bg-[#d9a52e] shadow-[0_0_12px_rgba(217,165,46,0.85),0_0_34px_rgba(217,165,46,0.38)]" />
          <span className="absolute inset-[14%] rounded-full border border-white/[0.025]" />
        </motion.div>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.09] mix-blend-soft-light"
        >
          <filter id="contact-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              seed="17"
              stitchTiles="stitch"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#contact-grain)"
            opacity="0.38"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.18)_58%,rgba(0,0,0,0.86)_100%)]" />

        <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-7 flex items-center gap-4 text-[9px] uppercase tracking-[0.42em] text-[#dcb052] md:mb-9 md:text-[10px]"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d9a52e]/60" />
            A conversation before the blueprint
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d9a52e]/60" />
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1.05,
              delay: 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true }}
            className="text-[clamp(5.5rem,16vw,11rem)] leading-[0.72] tracking-[-0.045em] text-[#f2ecdf] drop-shadow-[0_22px_60px_rgba(0,0,0,0.82)]"
            style={{ fontFamily: '"JB Cursive", cursive', fontWeight: 400 }}
          >
            Say hello!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.28,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="mx-auto mt-10 max-w-md text-sm font-light leading-7 text-white/42 md:mt-12 md:text-[15px]"
          >
            Tell us about the place that has been living in your imagination.
          </motion.p>

          <motion.button
            type="button"
            onClick={openForm}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{
              delay: 0.4,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="group mt-11 inline-flex items-center gap-4 border-b border-[#d9a52e]/45 pb-2 text-[10px] uppercase tracking-[0.28em] text-[#ead9b2] transition-colors duration-500 hover:border-[#e8bd5d] hover:text-white md:mt-13"
          >
            Begin the conversation
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
          </motion.button>
        </div>
      </section>

      {isClient && (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
          <DialogContent className="max-h-[94svh] w-[calc(100%-20px)] max-w-[760px] overflow-hidden rounded-none border border-[#d9a52e]/20 bg-[#070706] p-0 text-white shadow-[0_40px_160px_rgba(0,0,0,0.95),0_0_80px_rgba(217,165,46,0.055)] sm:rounded-none [&>button]:hidden">
            <div className="absolute right-4 top-4 z-50 sm:right-6 sm:top-6">
              <DialogClose asChild>
                <button
                  type="button"
                  onClick={closeForm}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/25 text-white/45 backdrop-blur-md transition-all duration-300 hover:border-[#d9a52e]/40 hover:text-white"
                >
                  <X className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                  <span className="sr-only">Close</span>
                </button>
              </DialogClose>
            </div>

            <div className="relative min-h-[min(760px,90svh)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 8% 0%, rgba(217,165,46,0.14), transparent 30%), radial-gradient(circle at 95% 100%, rgba(255,255,255,0.035), transparent 32%)",
                }}
              />

              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055] mix-blend-soft-light"
              >
                <filter id="dialog-grain">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.9"
                    numOctaves="3"
                    seed="9"
                    stitchTiles="stitch"
                  />
                </filter>
                <rect width="100%" height="100%" filter="url(#dialog-grain)" />
              </svg>

              {!isSubmitted && (
                <div className="relative z-10 flex min-h-[min(760px,90svh)] flex-col">
                  <div className="h-px w-full bg-white/8">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#9b6f1a] via-[#d9a52e] to-[#efd17e] shadow-[0_0_14px_rgba(217,165,46,0.45)]"
                      animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <div className="flex items-center justify-between px-6 pb-5 pt-7 sm:px-10 sm:pb-6 sm:pt-9">
                    <p className="text-[9px] uppercase tracking-[0.34em] text-[#d9a52e]">
                      Archidius
                    </p>
                    <p className="mr-12 text-[9px] tracking-[0.24em] text-white/25 sm:mr-14">
                      {String(step + 1).padStart(2, "0")} /{" "}
                      {String(totalSteps).padStart(2, "0")}
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    onKeyDown={handleKeyDown}
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-3 sm:px-10">
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                          key={step}
                          custom={direction}
                          variants={stepVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: 0.48,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="mx-auto w-full max-w-[620px] pb-8 pt-3 sm:pt-8"
                        >
                          {step === 0 && (
                            <div>
                              <StepHeading
                                eyebrow="Before the place"
                                title="Who is dreaming of it?"
                                description="Tell us your name, and where our reply may find you."
                              />

                              <div className="mt-9 space-y-5 sm:mt-11">
                                <PoeticInput
                                  label="Your name"
                                  placeholder="A name we can remember"
                                  value={formData.name}
                                  onChange={(value) =>
                                    updateField("name", value)
                                  }
                                  autoFocus
                                  required
                                />
                                <PoeticInput
                                  label="Where may we write back?"
                                  type="email"
                                  placeholder="Your email address"
                                  value={formData.email}
                                  onChange={(value) =>
                                    updateField("email", value)
                                  }
                                  required
                                />
                                <PoeticInput
                                  label="Should a voice feel easier"
                                  type="tel"
                                  placeholder="Your number, if you like"
                                  value={formData.phone}
                                  onChange={(value) =>
                                    updateField("phone", value)
                                  }
                                />
                              </div>
                            </div>
                          )}

                          {step === 1 && (
                            <div>
                              <StepHeading
                                eyebrow="The beginning"
                                title="What are we dreaming about today?"
                                description="Choose the nearest answer. It need not have a perfect name yet."
                              />

                              <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2">
                                {projectTypes.map((projectType) => (
                                  <ChoiceButton
                                    key={projectType}
                                    label={projectType}
                                    selected={
                                      formData.projectType === projectType
                                    }
                                    onClick={() =>
                                      updateField("projectType", projectType)
                                    }
                                  />
                                ))}
                              </div>
                            </div>
                          )}

                          {step === 2 && (
                            <div>
                              <StepHeading
                                eyebrow="The feeling"
                                title="How should it feel to be there?"
                                description="The truest design briefs often begin with an emotion."
                              />

                              <div className="mt-10 sm:mt-14">
                                <p className="mb-5 text-lg font-light text-white/65 sm:text-xl">
                                  I want this place to make people feel...
                                </p>
                                <Input
                                  autoFocus
                                  value={formData.feeling}
                                  onChange={(event) =>
                                    updateField("feeling", event.target.value)
                                  }
                                  placeholder="held, curious, quiet, alive, remembered..."
                                  className="h-auto rounded-none border-0 border-b border-white/15 bg-transparent px-0 py-4 text-xl font-light text-white shadow-none outline-none placeholder:text-white/18 focus-visible:border-[#d9a52e] focus-visible:ring-0 sm:text-2xl"
                                />
                                <p className="mt-7 text-xs italic leading-6 text-white/30">
                                  It may be one word, a memory, or something you
                                  cannot quite explain.
                                </p>
                              </div>
                            </div>
                          )}

                          {step === 3 && (
                            <div>
                              <StepHeading
                                eyebrow="A quiet confession"
                                title="How clearly can you see it already?"
                                description="There is no wrong distance from which to begin."
                              />

                              <div className="mt-8 space-y-3 sm:mt-10">
                                {clarityOptions.map((option) => (
                                  <ChoiceButton
                                    key={option}
                                    label={option}
                                    selected={formData.clarity === option}
                                    onClick={() =>
                                      updateField("clarity", option)
                                    }
                                  />
                                ))}
                              </div>

                              <div className="mt-8">
                                <PoeticInput
                                  label="If this place were a person, who would it be?"
                                  placeholder="Quiet, bold, warm, strange, timeless..."
                                  value={formData.personality}
                                  onChange={(value) =>
                                    updateField("personality", value)
                                  }
                                />
                              </div>
                            </div>
                          )}

                          {step === 4 && (
                            <div>
                              <StepHeading
                                eyebrow="Where the dream stands"
                                title="How close is it to becoming real?"
                                description="Even the most tender ideas eventually meet time and earth."
                              />

                              <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2">
                                {projectStages.map((stage) => (
                                  <ChoiceButton
                                    key={stage}
                                    label={stage}
                                    selected={formData.stage === stage}
                                    onClick={() => updateField("stage", stage)}
                                  />
                                ))}
                              </div>

                              <div className="mt-8 space-y-5">
                                <PoeticInput
                                  label="What must never be compromised?"
                                  placeholder="The old tree. Morning light. Grandmother's courtyard..."
                                  value={formData.nonNegotiable}
                                  onChange={(value) =>
                                    updateField("nonNegotiable", value)
                                  }
                                />
                                <PoeticInput
                                  label="When do you imagine walking through it?"
                                  placeholder="A season, a year, or whenever it is ready"
                                  value={formData.timeline}
                                  onChange={(value) =>
                                    updateField("timeline", value)
                                  }
                                />
                              </div>
                            </div>
                          )}

                          {step === 5 && (
                            <div>
                              <StepHeading
                                eyebrow="The story"
                                title="What is this place waiting to become?"
                                description="Tell us who it is for, what began it, and what you hope it will hold."
                              />

                              <div className="mt-8 sm:mt-10">
                                <Textarea
                                  autoFocus
                                  value={formData.message}
                                  onChange={(event) =>
                                    updateField("message", event.target.value)
                                  }
                                  required
                                  placeholder="A memory, a need, an impossible idea, a delightful chaos..."
                                  className="min-h-[210px] resize-none rounded-none border border-white/12 bg-white/[0.022] px-5 py-5 text-sm font-light leading-7 text-white placeholder:text-white/20 focus-visible:border-[#d9a52e]/65 focus-visible:ring-0"
                                />

                                {formData.message.length > 180 && (
                                  <motion.p
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 flex items-center gap-2 text-xs text-[#d9a52e]/70"
                                  >
                                    <Sparkles className="h-3 w-3" />
                                    We like storytellers.
                                  </motion.p>
                                )}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="border-t border-white/[0.07] bg-black/10 px-6 py-5 backdrop-blur-md sm:px-10 sm:py-6">
                      <div className="mx-auto flex w-full max-w-[620px] items-center justify-between">
                        <button
                          type="button"
                          onClick={goBack}
                          disabled={step === 0}
                          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-0"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          Back
                        </button>

                        {step < totalSteps - 1 ? (
                          <motion.button
                            type="button"
                            onClick={goNext}
                            disabled={!canContinue()}
                            whileHover={canContinue() ? { x: 3 } : undefined}
                            whileTap={
                              canContinue() ? { scale: 0.98 } : undefined
                            }
                            className="group inline-flex items-center gap-3 border-b border-[#d9a52e]/45 pb-2 text-[10px] uppercase tracking-[0.22em] text-[#e6bd5d] transition-all duration-300 hover:border-[#e6bd5d] hover:text-white disabled:cursor-not-allowed disabled:border-white/10 disabled:text-white/18"
                          >
                            Continue
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </motion.button>
                        ) : (
                          <motion.button
                            type="submit"
                            disabled={!canContinue()}
                            whileHover={canContinue() ? { y: -2 } : undefined}
                            whileTap={
                              canContinue() ? { scale: 0.98 } : undefined
                            }
                            className="inline-flex items-center gap-3 bg-[#d9a52e] px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-black transition-all duration-300 hover:bg-[#e5ba50] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/20"
                          >
                            Send our story
                            <ArrowRight className="h-3.5 w-3.5" />
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </form>
                </div>
              )}

              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#070706] px-8 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.65, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="mb-9 flex h-16 w-16 items-center justify-center rounded-full border border-[#d9a52e]/25"
                    >
                      <motion.div
                        initial={{
                          scale: 0,
                          boxShadow: "0 0 0 rgba(217,165,46,0)",
                        }}
                        animate={{
                          scale: 1,
                          boxShadow: "0 0 38px rgba(217,165,46,0.3)",
                        }}
                        transition={{ delay: 0.2, duration: 0.55 }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9a52e] text-black"
                      >
                        <Check className="h-4 w-4" />
                      </motion.div>
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.22 }}
                      className="mb-5 text-[9px] uppercase tracking-[0.34em] text-[#d9a52e]"
                    >
                      The first line has been drawn
                    </motion.p>

                    <motion.h3
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.32 }}
                      className="text-5xl leading-[0.82] tracking-[-0.03em] text-[#f2ecdf] sm:text-6xl"
                      style={{
                        fontFamily: '"JB Cursive", cursive',
                        fontWeight: 400,
                      }}
                    >
                      We have your story.
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.46 }}
                      className="mt-5 max-w-sm text-sm font-light leading-7 text-white/38"
                    >
                      WhatsApp is opening. Let&apos;s begin imagining together.
                    </motion.p>

                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: 110 }}
                      transition={{
                        delay: 0.58,
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mt-9 h-px bg-[#d9a52e]/55"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

interface StepHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

function StepHeading({ eyebrow, title, description }: StepHeadingProps) {
  return (
    <div>
      <p className="mb-4 text-[9px] uppercase tracking-[0.29em] text-[#d9a52e]/75">
        {eyebrow}
      </p>
      <h3 className="max-w-[600px] text-[clamp(2.2rem,7vw,4.25rem)] font-light leading-[0.93] tracking-[-0.035em] text-[#f1ebde]">
        {title}
      </h3>
      <p className="mt-5 max-w-lg text-sm font-light leading-6 text-white/38">
        {description}
      </p>
    </div>
  );
}

interface PoeticInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: React.HTMLInputTypeAttribute;
  autoFocus?: boolean;
  required?: boolean;
}

function PoeticInput({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  autoFocus = false,
  required = false,
}: PoeticInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-[9px] uppercase tracking-[0.22em] text-white/34">
        {label}
      </span>
      <Input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        required={required}
        className="h-12 rounded-none border-0 border-b border-white/12 bg-transparent px-0 text-sm font-light text-white shadow-none placeholder:text-white/18 focus-visible:border-[#d9a52e]/75 focus-visible:ring-0"
      />
    </label>
  );
}

interface ChoiceButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

function ChoiceButton({ label, selected, onClick }: ChoiceButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ x: 3 }}
      whileTap={{ scale: 0.99 }}
      className={`group flex min-h-14 w-full items-center justify-between border px-4 py-3.5 text-left text-sm font-light transition-all duration-300 ${
        selected
          ? "border-[#d9a52e]/60 bg-[#d9a52e]/9 text-white"
          : "border-white/9 bg-white/[0.018] text-white/52 hover:border-white/20 hover:bg-white/[0.035] hover:text-white"
      }`}
    >
      <span className="pr-4 leading-5">{label}</span>
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
          selected
            ? "border-[#d9a52e] bg-[#d9a52e]"
            : "border-white/18 group-hover:border-white/40"
        }`}
      >
        {selected && <Check className="h-2.5 w-2.5 text-black" />}
      </span>
    </motion.button>
  );
}
