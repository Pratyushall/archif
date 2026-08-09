"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function Footer() {
  const [isExpanded, setIsExpanded] = useState(true);

  const footerSections = [
    {
      title: "Locations",
      items: ["Brooklyn, NY", "Amsterdam, NL", "Tokyo, JP", "Berlin, DE"],
    },
    {
      title: "Services",
      items: [
        "Architecture",
        "Interior Design",
        "Urban Planning",
        "Consulting",
      ],
    },
    {
      title: "Connect",
      items: ["Instagram", "LinkedIn", "Email", "Phone"],
    },
  ];

  return (
    <footer className="w-full bg-background text-foreground border-t border-border">
      {/* Expandable Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-8 py-6 flex items-center justify-between glass glass-hover"
        transition={{ duration: 0.4 }}
      >
        <span className="text-sm font-light tracking-widest uppercase">
          ARCHIDIUS © 2024
        </span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <svg
            className="w-4 h-4 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.button>

      {/* Expandable Content */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isExpanded ? "auto" : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-16 max-w-7xl mx-auto">
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: isExpanded ? 1 : 0, y: isExpanded ? 0 : 8 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <h4 className="text-xs font-light tracking-widest uppercase mb-6 text-accent">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm font-light tracking-wide text-foreground/50 hover:text-foreground/80 transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          className="px-8 py-8 border-t border-border max-w-7xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <p className="text-xs font-light tracking-widest text-foreground/30">
            All rights reserved. Designed with intention.
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
