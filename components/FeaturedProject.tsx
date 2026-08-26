"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, type Variants } from "motion/react";
import type { Project } from "@/lib/projects";
import { GithubMark } from "./icons";

/**
 * The featured variant: a full-width ink panel for the strongest projects.
 * Same container edges and grid as ProjectShowcase, inverted palette, and
 * the Problem / Built / Result story as three aligned columns. Typography
 * and information architecture do the visual work; no decoration.
 */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const columns = (project: Project): [string, string][] => [
  ["Problem", project.problem],
  ["Built", project.build],
  ["Result", project.result ?? "Shipped and demonstrated end to end."],
];

export default function FeaturedProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const primaryUrl = project.link ?? project.github;
  const isLive = Boolean(project.link && project.link !== project.github);

  return (
    <article data-step className="bg-ink text-paper">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="p-6 sm:p-10 lg:p-14 lg:py-16"
      >
        {/* Metadata row: number / category left, technologies right */}
        <motion.p
          variants={item}
          className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 font-mono text-meta uppercase text-paper/60"
        >
          <span className="inline-flex flex-wrap items-center gap-2.5">
            <span className="tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="text-paper/30">
              /
            </span>
            <span>{project.category}</span>
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/50 px-2.5 py-0.5 text-[0.7rem] normal-case tracking-normal text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live App
              </span>
            ) : null}
          </span>
          <span>{project.stack.join(" · ")}</span>
        </motion.p>

        {/* Title */}
        <motion.h3
          variants={item}
          className="mt-10 font-display text-display-lg font-bold tracking-tight text-balance"
        >
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-start gap-3 transition-opacity duration-200 hover:opacity-80"
            >
              {project.name}
              <ArrowUpRight
                aria-hidden
                className="size-8 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          ) : (
            project.name
          )}
        </motion.h3>

        {/* One-sentence statement */}
        {project.statement ? (
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-lead text-pretty text-paper/85"
          >
            {project.statement}
          </motion.p>
        ) : null}

        {/* Problem / Built / Result — three aligned columns */}
        <div className="mt-12 grid gap-x-10 gap-y-8 border-t border-paper/15 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {columns(project).map(([label, text]) => (
            <motion.div key={label} variants={item}>
              <p className="font-mono text-meta uppercase text-paper/50">
                {label}
              </p>
              <p className="mt-3 text-body text-pretty text-paper/85">{text}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer links: GitHub and/or live project link */}
        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center justify-end gap-x-6 gap-y-3 border-t border-paper/15 pt-6"
        >
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep inline-flex items-center gap-2 font-mono text-meta uppercase text-paper/80 transition-colors duration-150 hover:text-paper active:translate-y-px"
            >
              <GithubMark className="size-3.5" />
              Source Code
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          ) : null}

          {isLive && project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep inline-flex items-center gap-1.5 font-mono text-meta uppercase text-paper/80 transition-colors duration-150 hover:text-paper active:translate-y-px"
            >
              Live Demo
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          ) : null}
        </motion.div>
      </motion.div>
    </article>
  );
}
