"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Restrained reference architecture for the hero: one vertical spine, four
 * stages, annotations drawn from the project facts themselves. Decorative
 * only (aria-hidden) — the same story is told in copy elsewhere.
 */
const stages = [
  { label: "Orchestrate", note: "Stateful multi-agent graphs" },
  { label: "Retrieve", note: "Sub-second over 10k+ lines" },
  { label: "Failover", note: "Across 4 LLM providers" },
  { label: "Serve", note: "Cached responses under 10ms" },
];

const ROW_H = 80;
const TOP = 24;
const SPINE_X = 38;
const HEIGHT = TOP + (stages.length - 1) * ROW_H;

export default function SystemDiagram() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden className="max-w-xs lg:ml-auto">
      <p className="mb-5 font-mono text-meta uppercase text-ink/50">
        Reference architecture
      </p>

      <svg
        viewBox={`0 0 340 ${HEIGHT}`}
        className="w-full"
        role="presentation"
        focusable="false"
      >
        {/* Spine: nodes are painted over it at rest */}
        <line
          x1={SPINE_X}
          y1={TOP}
          x2={SPINE_X}
          y2={HEIGHT}
          className="stroke-ink/20"
          strokeWidth="1"
        />

        {/* Data pulse traveling down the spine */}
        {!reduceMotion ? (
          <motion.circle
            cx={SPINE_X}
            cy={TOP}
            r="2.5"
            className="fill-cobalt"
            animate={{ y: [0, HEIGHT - TOP] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 1.2,
            }}
          />
        ) : null}

        {stages.map((stage, i) => (
          <motion.g
            key={stage.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
          >
            <rect
              x={SPINE_X - 6}
              y={TOP + i * ROW_H - 6}
              width="12"
              height="12"
              className="fill-paper stroke-ink/45"
              strokeWidth="1"
            />
            <text
              x="64"
              y={TOP + i * ROW_H + 1}
              fontSize="11"
              letterSpacing="1.2"
              className="fill-ink/85 font-mono uppercase"
            >
              {stage.label}
            </text>
            <text
              x="64"
              y={TOP + i * ROW_H + 16}
              fontSize="11.5"
              className="fill-ink/55"
            >
              {stage.note}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
