"use client";

import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";

import { fadeInUp, staggerContainer } from "@/lib/animations";
import { timeline } from "@/lib/siteData";

/**
 * Vertical timeline of NCC milestones with alternating cards.
 */
export default function NCCJourney() {
  return (
    <section
      id="ncc"
      className="scroll-mt-24 bg-[linear-gradient(180deg,#0f140f_0%,#1b2217_65%,#21160f_100%)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="mx-auto w-full max-w-6xl"
      >
        <motion.p variants={fadeInUp} className="section-kicker">
          NCC Journey
        </motion.p>
        <motion.h2 variants={fadeInUp} className="section-title max-w-3xl">
          Growth through command responsibility, endurance, and tactical discipline.
        </motion.h2>

        <div className="relative mt-12">
          <div className="absolute left-4 top-0 h-full w-px bg-brand-brown/45 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.article
                key={item.title}
                variants={fadeInUp}
                className="relative grid gap-4 sm:grid-cols-2 sm:items-center"
              >
                <div
                  className={
                    index % 2 === 0
                      ? "sm:order-1 sm:pr-10"
                      : "sm:order-2 sm:pl-10"
                  }
                >
                  <div className="rounded-2xl border border-brand-green/40 bg-brand-black/60 p-5 backdrop-blur">
                    <p className="font-heading text-sm uppercase tracking-[0.16em] text-brand-sand">
                      {item.year}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">{item.detail}</p>
                  </div>
                </div>

                <span className="absolute left-0 top-6 grid h-8 w-8 place-items-center rounded-full border border-brand-brown bg-brand-brown text-brand-black sm:left-1/2 sm:-translate-x-1/2">
                  <FiAward size={15} />
                </span>

                <div
                  className={
                    index % 2 === 0
                      ? "hidden sm:block sm:order-2"
                      : "hidden sm:block sm:order-1"
                  }
                />
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
