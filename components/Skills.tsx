import { Reveal } from "./motion";
import { Container, SectionIntro } from "./layout";

const featured = {
  label: "AI / Machine Learning",
  items:
    "LangGraph, RAG Pipelines, Multi-Agent Orchestration, Scikit-learn, LLM APIs, MCP",
};

const groups = [
  { label: "Languages", items: "Python, Java, C++, SQL" },
  { label: "Backend", items: "FastAPI, Node.js, REST APIs, Redis" },
  { label: "Databases", items: "MySQL, MongoDB, SQLite, ChromaDB" },
  {
    label: "Cloud & DevOps",
    items: "Docker, Git, GitHub, AWS (EC2, S3, Bedrock), n8n",
  },
];

const fundamentals = {
  label: "Computer Science",
  items:
    "Data Structures & Algorithms, OOP, Operating Systems, DBMS, Computer Networks, System Design",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-olive pb-28 pt-16 text-paper lg:pb-44 lg:pt-24"
    >
      <Container>
        <Reveal>
          <SectionIntro title="The toolbox." inverted>
            <p className="max-w-xl text-body-lg text-pretty text-paper/70">
              Heavy on the infrastructure side of AI — the systems layer that
              turns a model into a reliable product.
            </p>
          </SectionIntro>
        </Reveal>

        {/* Featured group */}
        <Reveal>
          <div className="mt-16 border-t border-paper/25 pt-10 lg:mt-24">
            <p className="font-mono text-meta uppercase text-paper/60">
              {featured.label}
            </p>
            <p className="mt-5 max-w-4xl font-display text-feature text-balance">
              {featured.items}
            </p>
          </div>
        </Reveal>

        {/* Remaining groups */}
        <div className="grid gap-x-16 gap-y-12 sm:grid-cols-2">
          {groups.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.06}>
              <div className="border-t border-paper/25 pt-6">
                <p className="font-mono text-meta uppercase text-paper/60">
                  {group.label}
                </p>
                <p className="mt-3 text-body-lg text-pretty text-paper/90">
                  {group.items}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Fundamentals strip */}
        <Reveal>
          <div className="mt-12 border-t border-paper/25 pt-6">
            <p className="font-mono text-meta uppercase text-paper/60">
              {fundamentals.label}
            </p>
            <p className="mt-3 text-body-lg text-pretty text-paper/90">
              {fundamentals.items}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
