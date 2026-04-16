"use client";

import { motion } from "framer-motion";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { personal, resumeLinks } from "@/lib/siteData";
import { scrollToId } from "@/lib/utils";

/**
 * Hero section with animated headline and call to action.
 */
export default function Hero() {
  const progress = useScrollProgress();
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL ?? resumeLinks[0]?.href ?? "#";

  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden px-4 pt-32 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(85,107,47,0.28),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(121,85,55,0.35),transparent_34%),linear-gradient(130deg,#0b0f0b_15%,#131612_50%,#1c120c_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-25 [background:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-6xl"
      >
        <motion.p
          variants={fadeInUp}
          className="mb-6 inline-flex rounded-full border border-brand-green/60 bg-brand-green/15 px-4 py-2 text-xs uppercase tracking-[0.2em] text-brand-sand"
        >
          {personal.name} Portfolio
        </motion.p>

        <motion.h1
          variants={fadeInUp}
          className="max-w-4xl font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          {personal.name}
          <span className="mt-3 block text-brand-sand">{personal.title}</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mt-8 max-w-3xl text-base leading-relaxed text-brand-muted sm:text-lg"
        >
          {personal.bio}
        </motion.p>

        <motion.p variants={fadeInUp} className="mt-4 max-w-3xl text-base text-brand-muted">
          {personal.objective}
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => scrollToId("projects")}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-green/85"
          >
            View Projects <FiArrowDownRight />
          </button>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-brown bg-brand-brown/20 px-6 py-3 text-sm font-semibold text-brand-sand transition hover:bg-brand-brown/35"
          >
            Download Resume <FiDownload />
          </a>
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-4 flex flex-wrap gap-2">
          {resumeLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-brand-green/45 bg-brand-black/40 px-3 py-1 text-xs text-brand-sand transition hover:bg-brand-green/20"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-brand-black/70">
        <motion.div
          className="h-full bg-brand-brown"
          style={{ transformOrigin: "left", scaleX: progress }}
        />
      </div>
    </section>
  );
}
