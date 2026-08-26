"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Container, SectionIntro } from "./layout";

/**
 * Pinned FRAME / WIRE / SHIP sequence. Facts per stage are pulled from the
 * projects themselves (hackathon ranks, failover routing, latency numbers).
 *
 * Desktop + motion-ok: pinned via CSS `position: sticky` and crossfaded via
 * a scroll listener + CSS transitions. No GSAP ScrollTrigger — this avoids
 * the conflict with SectionNavigation's wheel handler entirely.
 *
 * Mobile or reduced motion: stages render as a plain stacked list.
 */
const stages = [
  {
    word: "Frame",
    title: "Understand before you code",
    facts: [
      "Every project starts with the constraint, not the framework. What breaks first? What data doesn\u2019t exist yet?",
      "Five hackathons taught me that the teams who win are the ones who spend the first hour asking questions, not writing code.",
    ],
  },
  {
    word: "Wire",
    title: "Design for the failure case",
    facts: [
      "Stateful graphs over linear chains. If one node fails, the system should recover \u2014 not crash.",
      "Every external dependency gets a fallback. Every cache gets an invalidation strategy. Every pipeline gets an idempotency check.",
    ],
  },
  {
    word: "Ship",
    title: "Measure what matters",
    facts: [
      "Latency, cost, reliability \u2014 if it\u2019s not measured, it\u2019s not shipped. Dashboards before launch, not after.",
      "Production isn\u2019t the finish line. It\u2019s where you finally learn if your assumptions were right.",
    ],
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  /** Check media query for desktop + motion preference */
  const checkDesktop = useCallback(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    ).matches;
  }, []);

  useEffect(() => {
    setIsDesktop(checkDesktop());

    const mql = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    const onChange = () => setIsDesktop(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [checkDesktop]);

  useEffect(() => {
    if (!isDesktop) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        ticking = false;
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const sectionHeight = section.offsetHeight;
        const viewportHeight = window.innerHeight;

        // How far the section has scrolled: 0 when top hits viewport top,
        // 1 when the bottom of the section reaches the bottom of the viewport
        const scrolled = -rect.top;
        const totalTravel = sectionHeight - viewportHeight;

        if (totalTravel <= 0) return;

        const rawProgress = Math.max(0, Math.min(1, scrolled / totalTravel));
        setProgress(rawProgress);

        // Map progress to stage index
        const stageCount = stages.length;
        const idx = Math.min(
          stageCount - 1,
          Math.floor(rawProgress * stageCount),
        );
        setActiveIndex(idx);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount to set initial state
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, [isDesktop]);

  // Mobile / reduced-motion: plain stacked list
  if (!isDesktop) {
    return (
      <section id="process" className="bg-gold text-ink">
        <Container className="py-24 md:py-16">
          <SectionIntro
            title="Frame, wire, ship."
            note="How the work got built"
            noteClassName="text-ink/70"
          />

          <div className="mt-14 space-y-14 lg:mt-20">
            {stages.map((stage) => (
              <article key={stage.word} className="process-stage">
                <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
                  <p
                    aria-hidden
                    className="font-display text-mega lg:col-span-7"
                  >
                    {stage.word}
                  </p>
                  <div className="lg:col-span-5">
                    <p className="text-body-lg font-semibold">{stage.title}</p>
                    <ul className="mt-4 space-y-2">
                      {stage.facts.map((fact) => (
                        <li
                          key={fact}
                          className="text-body text-pretty text-ink/80"
                        >
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  // Desktop: sticky pinned crossfade
  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-gold text-ink"
      /* Extra height creates scroll distance for the crossfade.
         Each stage gets ~100vh of travel. */
      style={{ minHeight: `${stages.length * 100}vh` }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex min-h-dvh flex-col justify-center overflow-hidden"
      >
        <Container className="py-16">
          <SectionIntro
            title="Frame, wire, ship."
            note="How the work got built"
            noteClassName="text-ink/70"
          />

          {/* Stage area: layers stacked via CSS grid */}
          <div className="mt-14 grid lg:mt-20">
            {stages.map((stage, i) => {
              const isActive = i === activeIndex;

              return (
                <article
                  key={stage.word}
                  className="col-start-1 row-start-1 self-end"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? "translateY(0)"
                      : i < activeIndex
                        ? "translateY(-48px)"
                        : "translateY(48px)",
                    transition:
                      "opacity 0.45s ease-out, transform 0.45s ease-out",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
                    <p
                      aria-hidden
                      className="font-display text-mega lg:col-span-7"
                    >
                      {stage.word}
                    </p>
                    <div className="lg:col-span-5">
                      <p className="text-body-lg font-semibold">
                        {stage.title}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {stage.facts.map((fact) => (
                          <li
                            key={fact}
                            className="text-body text-pretty text-ink/80"
                          >
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sequence rail */}
          <div className="mt-14 hidden md:block" aria-hidden>
            <div className="flex justify-between font-mono text-meta uppercase text-ink/60">
              {stages.map((s) => (
                <span key={s.word}>{s.word}</span>
              ))}
            </div>
            <div className="mt-3 h-px w-full bg-ink/25">
              <div
                className="h-px w-full origin-left bg-ink"
                style={{
                  transform: `scaleX(${progress})`,
                  transition: "transform 0.15s ease-out",
                }}
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
