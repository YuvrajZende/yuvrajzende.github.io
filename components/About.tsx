import CountUp from "./CountUp";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion";
import { Container } from "./layout";

const stats = [
  {
    value: 3,
    decimals: 0,
    suffix: "",
    label: "Hackathons placed",
    note: "National-level, including Smart India & Guidewire",
  },
  {
    value: 800,
    decimals: 0,
    suffix: "+",
    label: "DSA problems solved",
    note: "Peak rating 1699 on LeetCode",
  },
  {
    value: 78,
    decimals: 0,
    suffix: "",
    label: "Guidewire DEVTrails rank",
    note: "Of 4,000+ teams nationwide",
  },
] as const;

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-44">
      <Container>
        {/* Manifesto lede */}
        <Reveal>
          <h2 className="max-w-4xl font-display text-hsec font-bold text-balance">
            I don&apos;t wait for things to be perfect. I ship, measure, and
            iterate.
          </h2>
        </Reveal>

        {/* Paragraph anchored to the same grid, split for scanning */}
        <div className="mt-10 grid gap-x-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <div className="space-y-5 text-body-lg text-pretty text-ink/70">
              <p>
                Most of my CS degree at Parul University has been spent
                building things that work outside the classroom — multi-agent
                pipelines, retrieval systems, production backends. The kind
                of work where uptime matters more than a grade.
              </p>
              <p>
                Five national hackathons in, I&apos;ve learned that the gap
                between a demo and a product is where the real engineering
                happens. That&apos;s where I like to be.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Deliberate transition into the numbers */}
        <p className="mt-20 font-mono text-meta uppercase text-ink/60 lg:mt-28">
          By the numbers
        </p>

        {/* Equal three-column system */}
        <dl className="mt-4 grid gap-y-12 border-t border-ink/15 pt-10 sm:grid-cols-3 sm:gap-x-10">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              className={cn(
                "min-w-0",
                i > 0 && "sm:border-l sm:border-ink/15 sm:pl-10",
              )}
            >
              <dd className="font-display text-display-lg font-bold tabular-nums tracking-tight">
                <CountUp to={stat.value} decimals={stat.decimals} />
                {stat.suffix}
              </dd>
              <dt className="mt-3 font-mono text-meta uppercase">
                {stat.label}
              </dt>
              <p className="mt-1 text-body text-ink/60">{stat.note}</p>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
