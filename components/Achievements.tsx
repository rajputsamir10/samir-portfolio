"use client";

import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";

import { fadeInUp, scaleIn, staggerContainer } from "@/lib/animations";
import { achievements } from "@/lib/siteData";

/**
 * Achievement badges and notable milestones.
 */
export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 bg-brand-black px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={staggerContainer}
        className="mx-auto w-full max-w-6xl"
      >
        <motion.p variants={fadeInUp} className="section-kicker">
          Achievements
        </motion.p>
        <motion.h2 variants={fadeInUp} className="section-title max-w-3xl">
          Certifications and mission milestones earned with consistent discipline.
        </motion.h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <motion.article
              key={`${item.title}-${item.year}`}
              variants={scaleIn}
              className="rounded-2xl border border-brand-brown/35 bg-brand-brown/10 p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-brand-brown bg-brand-brown text-brand-black">
                <FiAward />
              </span>
              <h3 className="mt-4 font-heading text-xl text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-brand-muted">{item.issuer}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-brand-sand">
                {item.year}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
