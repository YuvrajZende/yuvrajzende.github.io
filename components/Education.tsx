import { Reveal } from "./motion";
import { Container, SectionIntro } from "./layout";

const groups = [
  {
    label: "Competition track record",
    items: [
      "Rank 78 / 4,000+ teams — Guidewire DEVTrails 2026",
      "Top 50 / 300+ teams — ServiceNow × Deloitte Hackathon",
      "Selected: Smart India Hackathon, Google DeepMind Gemini Challenge, AI for Bharat",
      "Top 4% — MHT-CET 2023",
    ],
  },
  {
    label: "Certifications & problem solving",
    items: [
      "800+ DSA problems — LeetCode 1699, CodeChef 2-Star (1447)",
      "Smart Interviews Smart Coder — ranked 1,638 / 45,000+",
      "ServiceNow CAD + CSA certified",
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="pb-28 pt-16 lg:pb-44 lg:pt-24">
      <Container>
        <Reveal>
          <SectionIntro title="Credentials" note="2023 — 2027" />
        </Reveal>

        {/* Degree block */}
        <Reveal>
          <div className="mt-12 border-t-2 border-ink pt-8">
            <h3 className="font-display text-display-lg font-bold tracking-tight">
              Parul University
            </h3>
            <div className="mt-6 flex flex-wrap gap-x-12 gap-y-4">
              <p className="text-body-lg">
                B.Tech in Computer Science Engineering (AI/ML)
              </p>
              <p className="font-mono text-meta tabular-nums uppercase text-ink/60">
                Vadodara, Gujarat
              </p>
              <p className="font-mono text-meta tabular-nums uppercase">
                CGPA 8.22 / 10
              </p>
            </div>
          </div>
        </Reveal>

        {/* Achievements clustered, no per-row rules */}
        <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {groups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.08}>
              <p className="font-mono text-meta uppercase text-ink/60">
                {group.label}
              </p>
              <ul className="mt-6 space-y-5">
                {group.items.map((item) => (
                  <li key={item} className="text-body-lg text-pretty">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
