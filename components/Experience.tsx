"use client";

import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

import { fadeInUp, staggerContainer } from "@/lib/animations";
import { experiences } from "@/lib/siteData";

/**
 * Work history cards with achievements and stack tags.
 */
export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-brand-black px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="mx-auto w-full max-w-6xl"
      >
        <motion.p variants={fadeInUp} className="section-kicker">
          Experience
        </motion.p>
        <motion.h2 variants={fadeInUp} className="section-title max-w-3xl">
          Building products that stay fast, reliable, and user-focused.
        </motion.h2>

        <div className="mt-10 grid gap-6">
          {experiences.map((item) => (
            <motion.article
              key={item.company}
              variants={fadeInUp}
              className="rounded-3xl border border-brand-green/35 bg-brand-green/10 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-brand-sand">
                    <FiBriefcase /> {item.company}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl text-white">{item.role}</h3>
                </div>
                <span className="rounded-full border border-brand-brown/60 bg-brand-brown/20 px-4 py-1 text-xs text-brand-sand">
                  {item.duration}
                </span>
              </div>

              <ul className="mt-5 grid gap-2 text-sm text-brand-muted">
                {item.highlights.map((point) => (
                  <li key={point} className="rounded-xl border border-white/5 bg-brand-black/45 px-3 py-2">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-brand-green/50 bg-brand-black/70 px-3 py-1 text-xs text-brand-sand"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
