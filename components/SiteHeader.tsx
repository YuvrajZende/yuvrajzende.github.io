"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_GOTO_EVENT } from "./SectionNavigation";
import { Container } from "./layout";
import { GithubMark, LinkedInMark } from "./icons";

/** Sections dark enough that the header must flip to paper text. */
const DARK_SECTIONS = ["#skills", "#contact"];

const navLink = (onDark: boolean) =>
  cn(
    "link-sweep font-mono text-meta uppercase transition-colors duration-200",
    onDark ? "text-paper/85 hover:text-paper" : "text-ink/70 hover:text-ink",
  );

/**
 * Fixed header, solid type. IntersectionObserver watches the top band of the
 * viewport; over the olive and cobalt fields the palette flips to paper so
 * contrast stays strong without blend tricks.
 */
export default function SiteHeader() {
  const [onDark, setOnDark] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const els = DARK_SECTIONS.map((s) => document.querySelector(s)).filter(
      (el): el is Element => Boolean(el),
    );
    if (!els.length) return;

    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setOnDark(visible.size > 0);
      },
      // A thin band where the fixed header sits
      { rootMargin: "0px 0px -88% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /** Anchor travel. Dispatches to the navigation controller for a smooth
   *  animated scroll. Reduced-motion users get a native instant jump. */
  const handleAnchor = (event: MouseEvent<HTMLDivElement>) => {
    const anchor = (event.target as HTMLElement).closest("a[href^='#']");
    if (!anchor) return;
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();

    if (reduceMotion) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    } else {
      window.dispatchEvent(new CustomEvent(NAV_GOTO_EVENT, { detail: id }));
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="pt-[env(safe-area-inset-top)]">
        <nav aria-label="Primary">
          <Container
            className="flex h-16 items-center justify-between"
            onClick={handleAnchor}
          >
            <div
              className={cn(
                "flex items-center gap-x-8 transition-colors duration-200",
                onDark ? "text-paper" : "text-ink",
              )}
            >
              <a href="#top" className="font-display font-bold tracking-tight">
                Yuvraj Zende
              </a>
              <div className="hidden items-center gap-x-7 sm:flex">
                <a href="#about" className={navLink(onDark)}>
                  About
                </a>
                <a href="#projects" className={navLink(onDark)}>
                  Work
                </a>
                <a
                  href="https://drive.google.com/file/d/138B-cvalFEd2-f3M_UP46HVFysjX-tz_/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    navLink(onDark),
                    "inline-flex items-center gap-1",
                  )}
                >
                  Resume
                  <ArrowUpRight aria-hidden className="size-3 opacity-60" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-x-3 sm:gap-x-4">
              <a
                href="https://www.linkedin.com/in/yuvraj-zende-9142a82a5"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={cn(
                  "p-1.5 transition-opacity duration-150 hover:opacity-70",
                  onDark ? "text-paper" : "text-ink",
                )}
              >
                <LinkedInMark className="size-4" />
              </a>

              <a
                href="https://github.com/YuvrajZende"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={cn(
                  "p-1.5 transition-opacity duration-150 hover:opacity-70",
                  onDark ? "text-paper" : "text-ink",
                )}
              >
                <GithubMark className="size-4" />
              </a>

              <a
                href="#contact"
                className={cn(
                  "rounded-full border px-4 py-1.5 font-mono text-meta uppercase transition-colors duration-200",
                  onDark
                    ? "border-paper/60 text-paper hover:bg-paper hover:text-cobalt"
                    : "border-ink/40 text-ink hover:bg-ink hover:text-paper",
                )}
              >
                Get in touch
              </a>
            </div>
          </Container>
        </nav>
      </div>
    </header>
  );
}
