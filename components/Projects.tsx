import { projects } from "@/lib/projects";
import FeaturedProject from "./FeaturedProject";
import ProjectShowcase from "./ProjectShowcase";
import { Reveal } from "./motion";
import { Container, SectionIntro } from "./layout";

export default function Projects() {
  return (
    <section id="projects" className="py-28 lg:py-44">
      <Container>
        <Reveal>
          <SectionIntro title="Selected work">
            <p className="max-w-xl text-body-lg text-pretty text-ink/70">
              Five projects, each one shipped and measured. Pipelines,
              platforms, and agent systems with real outcomes.
            </p>
          </SectionIntro>
        </Reveal>

        {/* Editorial rhythm: standard rows, with ink panels marking the
            strongest work (Asteroid AI, Multi-Agent platform) */}
        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
          {projects.map((project, i) => (
            <Reveal key={project.name}>
              {project.featured ? (
                <FeaturedProject project={project} index={i} />
              ) : (
                <ProjectShowcase project={project} index={i} />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-16 border-t border-ink/15 pt-8 font-mono text-meta uppercase text-ink/60">
            Source and demos land here as they go public. Meanwhile:{" "}
            <a
              href="https://github.com/YuvrajZende"
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep transition-opacity duration-150 hover:opacity-70"
            >
              github.com/YuvrajZende
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
