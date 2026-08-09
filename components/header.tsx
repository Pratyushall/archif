"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.header
      className="fixed top-8 left-8 right-8 z-50 flex items-center justify-between px-6 py-3 glass glass-hover rounded-lg"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.button
        onClick={handleLogoClick}
        className="text-base font-light tracking-widest text-foreground cursor-pointer"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.3 }}
      >
        ARCHIDIUS
      </motion.button>
      <nav className="flex items-center gap-10 text-xs font-light tracking-widest uppercase">
        {["Work", "Thinking", "Contact"].map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-foreground/60 hover:text-foreground/90 transition-colors duration-300"
            whileHover={{ y: -0.5 }}
            transition={{ duration: 0.3 }}
          >
            {item}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  );
}
