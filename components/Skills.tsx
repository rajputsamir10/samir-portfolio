"use client";

import { motion } from "framer-motion";

import { fadeInUp, staggerContainer } from "@/lib/animations";
import { skills } from "@/lib/siteData";

/**
 * Skill categories rendered directly from resume-listed technologies.
 */
export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-brand-black px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="mx-auto w-full max-w-6xl"
      >
        <motion.p variants={fadeInUp} className="section-kicker">
          Skills
        </motion.p>
        <motion.h2 variants={fadeInUp} className="section-title max-w-3xl">
          Resume-verified technical stack and core competencies.
        </motion.h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {skills.map((group) => (
            <motion.article
              key={group.category}
              variants={fadeInUp}
              className="rounded-2xl border border-brand-green/35 bg-brand-green/10 p-5"
            >
              <h3 className="font-heading text-2xl text-white">{group.category}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="rounded-full border border-brand-brown/50 bg-brand-black/60 px-3 py-1 text-sm text-brand-sand"
                  >
                    {item.name}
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
