import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import { MotionProvider } from "@/components/motion";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import SectionNavigation from "@/components/SectionNavigation";
import SiteHeader from "@/components/SiteHeader";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <MotionProvider>
      <SiteHeader />

      <main id="top">
        <Hero />
        <About />
        <Process />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      {/* The ONE outer-navigation controller, mounted EXACTLY once. It sits
          after </main> so its effect runs strictly after Process creates the
          pinned ScrollTrigger this controller carves out of scene navigation.
          A second mount here would mean two wheel controllers fighting over
          the same gesture (double scrolling) — never add another instance. */}
      <SectionNavigation />
    </MotionProvider>
  );
}
