"use client";

import { motion } from "framer-motion";

export function Story() {
  return (
    <section className="w-full py-40 px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Column 1 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-accent text-xs tracking-widest uppercase mb-4">
              Studio Foundation
            </p>
            <h3 className="text-2xl font-light text-foreground mb-6 tracking-tight">
              Our Story
            </h3>
            <p className="text-base font-light text-foreground/55 leading-relaxed">
              Founded in 2024, ARCHIDIUS emerged from a commitment to
              thoughtful, intentional design. We believe architecture is a
              language—one that speaks to how we live, work, and connect.
            </p>
          </motion.div>

          {/* Column 2 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-accent text-xs tracking-widest uppercase mb-4">
              Design Philosophy
            </p>
            <h3 className="text-2xl font-light text-foreground mb-6 tracking-tight">
              Our Approach
            </h3>
            <p className="text-base font-light text-foreground/55 leading-relaxed">
              We approach each project with curiosity and restraint. By
              understanding context, constraints, and human needs, we create
              spaces that resonate with intention and beauty.
            </p>
          </motion.div>

          {/* Column 3 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-accent text-xs tracking-widest uppercase mb-4">
              Working Model
            </p>
            <h3 className="text-2xl font-light text-foreground mb-6 tracking-tight">
              Collaboration
            </h3>
            <p className="text-base font-light text-foreground/55 leading-relaxed">
              We partner with clients, craftspeople, and communities to bring
              visions to life. Every project is a dialogue—not a monologue.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
