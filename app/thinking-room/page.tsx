import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";

export const metadata = {
  title: "The Thinking Room - ARCHIDIUS",
  description: "Our thoughts on design, culture, and the built environment.",
};

export default function ThinkingRoomPage() {
  const essays = [
    {
      id: 1,
      title: "On Restraint in Design",
      date: "November 2024",
      excerpt:
        "Exploring how less can truly be more when every detail serves a purpose.",
      tags: ["Design", "Philosophy"],
    },
    {
      id: 2,
      title: "The Language of Space",
      date: "October 2024",
      excerpt:
        "Architecture speaks before words. Understanding this language is fundamental.",
      tags: ["Architecture", "Theory"],
    },
    {
      id: 3,
      title: "Designing for Community",
      date: "September 2024",
      excerpt:
        "How public spaces can foster connection and belonging in the modern world.",
      tags: ["Urban Planning", "Community"],
    },
  ];

  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Header />

      <section className="relative w-full min-h-[60vh] flex items-center justify-center px-8 pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-6xl md:text-7xl font-light text-black mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            The Thinking Room
          </motion.h1>
          <motion.p
            className="text-xl font-light text-black/60 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            A curated collection of essays and reflections on design,
            architecture, and the built environment.
          </motion.p>
        </div>
      </section>

      <section className="w-full py-20 px-8 border-t border-black/5">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {essays.map((essay, index) => (
              <motion.article
                key={essay.id}
                className="pb-12 border-b border-black/5 last:border-b-0 cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <p className="text-sm font-light text-black/40 mb-3 tracking-widest uppercase">
                  {essay.date}
                </p>
                <h2 className="text-3xl md:text-4xl font-light text-black mb-4 tracking-tight group-hover:text-black/70 transition-colors">
                  {essay.title}
                </h2>
                <p className="text-lg font-light text-black/60 mb-4 leading-relaxed max-w-2xl">
                  {essay.excerpt}
                </p>
                <div className="flex gap-3 flex-wrap">
                  {essay.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-light text-black/50 px-3 py-1 border border-black/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
