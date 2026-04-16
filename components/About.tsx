"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { fadeInUp, scaleIn, staggerContainer } from "@/lib/animations";
import { personal, stats } from "@/lib/siteData";

/**
 * About section with profile summary and headline metrics.
 */
export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-brand-black px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={staggerContainer}
        className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <motion.div variants={scaleIn} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-brand-brown/50 bg-brand-green/10 p-2">
            <Image
              src="/assets/profile.jpg"
              alt="Portrait of Samir Singh"
              width={720}
              height={900}
              className="h-full min-h-[420px] w-full rounded-2xl object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-xl bg-brand-black/70 p-3 backdrop-blur">
              <p className="font-heading text-sm uppercase tracking-[0.16em] text-brand-sand">
                Final Year BCA
              </p>
              <p className="text-sm text-brand-muted">2023 - 2026 | CGPA 7.5 | 6th Semester</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} className="space-y-6">
          <motion.p variants={fadeInUp} className="section-kicker">
            About
          </motion.p>
          <motion.h2 variants={fadeInUp} className="section-title">
            Discipline-trained, product-minded, execution-focused.
          </motion.h2>
          <motion.p variants={fadeInUp} className="section-body">
            {personal.education}
          </motion.p>
          <motion.p variants={fadeInUp} className="section-body">
            {personal.objective}
          </motion.p>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {stats.map((item) => (
              <motion.article
                key={item.label}
                variants={scaleIn}
                className="rounded-2xl border border-brand-green/35 bg-brand-green/10 p-5"
              >
                <p className="font-heading text-3xl text-brand-sand">{item.value}</p>
                <p className="mt-2 text-sm text-brand-muted">{item.label}</p>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
