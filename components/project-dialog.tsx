"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { PhotoDeck } from "@/components/photo-deck";
import { LocationName } from "@/lib/types";
import { locationImages } from "@/lib/project-data";

interface ProjectDialogProps {
  isOpen: boolean;
  onClose: () => void;
  project?: {
    id: string;
    title: string;
    location: LocationName;
    year: string;
    description: string;
    imageUrl: string;
  };
}

export function ProjectDialog({
  isOpen,
  onClose,
  project,
}: ProjectDialogProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !project) return null;

  const deckImages = locationImages[project.location]?.images || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-black/10 p-0 gap-0">
        <DialogClose className="absolute right-4 top-4 z-10" />

        <div className="flex flex-col lg:flex-row gap-8 p-8">
          {/* Left Column - Photo Deck */}
          <div className="flex-1">
            <PhotoDeck images={deckImages} locationName={project.location} />
          </div>

          {/* Right Column - Info */}
          <motion.div
            className="flex-1 flex flex-col justify-between"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <p className="text-xs font-light text-black/60 tracking-widest uppercase mb-4">
                {project.location} • {project.year}
              </p>
              <h2 className="text-5xl font-light text-black mb-8 tracking-tight leading-tight">
                {project.title}
              </h2>
              <p className="text-base font-light text-black/70 leading-relaxed mb-8 max-w-lg">
                {project.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-light text-black/50 tracking-widest uppercase">
                Location: {project.location}
              </div>
              <a
                href={`https://wa.me/?text=Interested%20in%20${encodeURIComponent(project.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 border border-black/20 text-sm font-light text-black hover:bg-black hover:text-white transition-all tracking-wide uppercase"
              >
                Connect on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
