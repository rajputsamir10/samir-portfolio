"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

import { fadeInUp, staggerContainer } from "@/lib/animations";
import { projects } from "@/lib/siteData";
import { cn } from "@/lib/utils";

const filters = ["all", "web", "mobile", "ai"] as const;

/**
 * Project gallery with category filtering and hover interactions.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("all");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-[linear-gradient(180deg,#121712_0%,#1d241a_50%,#2a1b13_100%)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="mx-auto w-full max-w-6xl"
      >
        <motion.p variants={fadeInUp} className="section-kicker">
          Projects
        </motion.p>
        <motion.h2 variants={fadeInUp} className="section-title max-w-3xl">
          Practical products built with usability, velocity, and deployment in mind.
        </motion.h2>

        <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm capitalize transition",
                filter === activeFilter
                  ? "border-brand-brown bg-brand-brown text-brand-black"
                  : "border-brand-green/45 bg-brand-black/40 text-brand-sand hover:border-brand-brown",
              )}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeInUp}
              className="group overflow-hidden rounded-3xl border border-brand-green/40 bg-brand-black/55 transition hover:-translate-y-1 hover:shadow-[0_18px_30px_rgba(0,0,0,0.25)]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  width={640}
                  height={420}
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-brand-black/75 px-3 py-1 text-xs uppercase tracking-[0.16em] text-brand-sand">
                  {project.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-heading text-2xl text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-brand-green/45 bg-brand-green/10 px-3 py-1 text-xs text-brand-sand"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-brown/70 px-4 text-sm text-brand-sand transition hover:bg-brand-brown/25"
                    >
                      <FiGithub /> GitHub
                    </a>
                  ) : null}
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green px-4 text-sm text-white transition hover:bg-brand-green/85"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
