"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

/**
 * Header anchors (and any other UI that needs to move the viewport) dispatch
 * this event instead of starting their own scroll mechanism, so the desktop
 * page has exactly ONE thing that moves it: this controller's gsap tween.
 */
export const NAV_GOTO_EVENT = "sectionnav:goto";

/**
 * SECTION NAVIGATION — handles only programmatic anchor navigation.
 *
 * Wheel and keyboard scroll are fully native: the page scrolls continuously
 * so the user can see all content. Header anchor clicks and NAV_GOTO_EVENT
 * requests use a smooth gsap scrollTo tween for polished transitions.
 */
export default function SectionNavigation() {
  useEffect(() => {
    const docTop = (el: Element) =>
      el.getBoundingClientRect().top + window.scrollY;

    /** Smooth-scroll to a section by selector (e.g. "#about") */
    const goToSection = (selector: string) => {
      const el = document.querySelector(selector);
      if (!el) return;
      const y = docTop(el);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      gsap.to(window, {
        duration: 0.8,
        ease: "power3.inOut",
        scrollTo: {
          y: Math.min(y, max),
          autoKill: true,
        },
        overwrite: "auto",
      });
    };

    const onNavEvent = (event: Event) =>
      goToSection((event as CustomEvent<string>).detail);

    window.addEventListener(NAV_GOTO_EVENT, onNavEvent);

    return () => {
      window.removeEventListener(NAV_GOTO_EVENT, onNavEvent);
      gsap.killTweensOf(window);
    };
  }, []);

  return null;
}
