"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "./layout";
import SystemDiagram from "./SystemDiagram";

/** Masked line reveal: each line rises out of its own overflow mask. */
const line = {
  hidden: { y: "110%" },
  show: (delay: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay, ease: "easeOut" as const },
  }),
};

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section className="flex min-h-dvh flex-col">
      <Container className="flex flex-1 flex-col justify-center pb-16 pt-20 lg:pt-24">
        {/* One metadata row: identity left, availability right, baselines shared */}
        <div className="grid items-baseline gap-x-8 gap-y-3 lg:grid-cols-12">
          <motion.p
            variants={fade}
            custom={0}
            initial="hidden"
            animate="show"
            className="font-mono text-meta uppercase lg:col-span-7"
          >
            Yuvraj Zende <span className="text-ink/40">/</span> AI & Systems Engineer
          </motion.p>

          <motion.div
            variants={fade}
            custom={0.08}
            initial="hidden"
            animate="show"
            className="lg:col-span-5 lg:justify-self-end"
          >
            <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 px-3.5 py-1.5 font-mono text-meta uppercase text-ink/70">
              Open to full-time and internship roles
              <span aria-hidden className="size-1.5 rounded-full bg-cobalt" />
            </p>
          </motion.div>
        </div>

        {/* Statement */}
        <h1 className="mt-10 font-display text-display-xl lg:mt-12">
          <span className="line-mask pb-1">
            <motion.span
              variants={line}
              custom={0.14}
              initial="hidden"
              animate="show"
              className="block"
            >
              I build AI that
            </motion.span>
          </span>
          <span className="line-mask pb-1">
            <motion.span
              variants={line}
              custom={0.24}
              initial="hidden"
              animate="show"
              className="block"
            >
              actually <span className="text-cobalt">ships.</span>
            </motion.span>
          </span>
        </h1>

        {/* Description + CTAs as one block; diagram anchors the right */}
        <div className="mt-12 grid gap-x-8 gap-y-14 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <motion.p
              variants={fade}
              custom={0.36}
              initial="hidden"
              animate="show"
              className="max-w-lg text-lead text-pretty text-ink/75"
            >
              Agent systems, RAG pipelines, and ML infrastructure — designed
              to survive production, not just demos.
            </motion.p>

            <motion.div
              variants={fade}
              custom={0.46}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="#projects"
                className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-colors duration-200 hover:bg-cobalt active:translate-y-px"
              >
                See the work
              </Link>
              <Link
                href="#contact"
                className="rounded-full border border-ink/30 px-6 py-3 font-medium transition-colors duration-200 hover:border-ink active:translate-y-px"
              >
                Get in touch
              </Link>
              <a
                href="https://drive.google.com/file/d/138B-cvalFEd2-f3M_UP46HVFysjX-tz_/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3 font-medium transition-colors duration-200 hover:border-ink active:translate-y-px"
              >
                Resume
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={fade}
            custom={0.55}
            initial="hidden"
            animate="show"
            className="lg:col-span-6 lg:col-start-7"
          >
            <SystemDiagram />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
