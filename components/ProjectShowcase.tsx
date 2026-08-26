import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { GithubMark } from "./icons";

/**
 * The one project composition. Every entry renders through this component so
 * number, title, visual panel, description, and metadata always share the
 * same grid, alignment, spacing, and hierarchy.
 *
 * Vertical rhythm inside a card (fixed): 8 after header row, then 10 between
 * every block. Content grows naturally; positions never change.
 */
export default function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const primaryUrl = project.link ?? project.github;
  const isLive = Boolean(project.link && project.link !== project.github);

  return (
    <article data-step className="border-t-2 border-ink pt-8 lg:pt-10">
      {/* Number / category */}
      <p className="inline-flex flex-wrap items-center gap-2.5 font-mono text-meta uppercase">
        <span className="tabular-nums text-cobalt">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden className="text-ink/30">
          /
        </span>
        <span className="text-ink/60">{project.category}</span>
        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 px-2.5 py-0.5 text-[0.7rem] normal-case tracking-normal text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live App
          </span>
        ) : null}
      </p>

      {/* Title */}
      <h3 className="mt-8 font-display text-display-lg font-bold tracking-tight text-balance">
        {primaryUrl ? (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-start gap-3 transition-colors duration-200 hover:text-cobalt"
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
      </h3>

      {/* Visual slot: the headline result, set large. Same panel, same spot,
          same proportions on every card. */}
      {project.result ? (
        <div className="mt-10 flex min-h-44 flex-col justify-between bg-paper-deep p-6 sm:p-10 lg:min-h-56 lg:p-12">
          <p className="font-mono text-meta uppercase text-ink/50">Result</p>
          <p className="mt-6 max-w-3xl font-display text-hsec font-bold tracking-tight text-balance">
            {project.result}
          </p>
        </div>
      ) : null}

      {/* Description: summary left, problem/build right — same 7/5 split */}
      <div className="mt-10 grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <p className="text-lead text-pretty text-ink/80 lg:col-span-7">
          {project.summary}
        </p>
        <div className="space-y-6 lg:col-span-4 lg:col-start-9">
          <div>
            <p className="font-mono text-meta uppercase text-ink/50">Problem</p>
            <p className="mt-2 text-body text-pretty text-ink/75">
              {project.problem}
            </p>
          </div>
          <div>
            <p className="font-mono text-meta uppercase text-ink/50">Built</p>
            <p className="mt-2 text-body text-pretty text-ink/75">
              {project.build}
            </p>
          </div>
        </div>
      </div>

      {/* Technologies + links footer */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
        <ul
          aria-label="Technologies"
          className="flex flex-wrap gap-x-3 gap-y-1"
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="font-mono text-meta uppercase text-ink/60"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep inline-flex items-center gap-1.5 font-mono text-meta uppercase transition-opacity duration-150 hover:opacity-70"
            >
              <GithubMark className="size-3.5" />
              Source
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          ) : null}

          {isLive && project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep inline-flex items-center gap-1.5 font-mono text-meta uppercase transition-opacity duration-150 hover:opacity-70"
            >
              Live Demo
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
