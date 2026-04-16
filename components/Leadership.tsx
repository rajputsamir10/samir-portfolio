"use client";

import { motion } from "framer-motion";
import { FiShield } from "react-icons/fi";

import { fadeInUp, scaleIn, staggerContainer } from "@/lib/animations";
import { leadership } from "@/lib/siteData";

/**
 * Leadership roles highlighting cross-team ownership.
 */
export default function Leadership() {
  return (
    <section
      id="leadership"
      className="scroll-mt-24 bg-[linear-gradient(180deg,#101410_0%,#181f14_50%,#2a1a12_100%)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="mx-auto w-full max-w-6xl"
      >
        <motion.p variants={fadeInUp} className="section-kicker">
          Leadership
        </motion.p>
        <motion.h2 variants={fadeInUp} className="section-title max-w-3xl">
          Trusted to lead teams, enforce quality, and execute on time.
        </motion.h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {leadership.map((item) => (
            <motion.article
              key={item.title}
              variants={scaleIn}
              className="rounded-2xl border border-brand-brown/40 bg-brand-black/50 p-6 transition hover:-translate-y-1 hover:border-brand-brown/70"
            >
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-sand">
                <FiShield /> {item.organization}
              </p>
              <h3 className="mt-3 font-heading text-2xl text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">{item.summary}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
