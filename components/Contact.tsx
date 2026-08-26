import { MapPin, Phone } from "lucide-react";
import CopyButton from "./CopyButton";
import { GithubMark, LeetCodeMark, LinkedInMark } from "./icons";
import { Reveal } from "./motion";
import { Container } from "./layout";

export default function Contact() {
  return (
    <section id="contact" className="bg-cobalt text-paper">
      <Container className="flex min-h-dvh flex-col py-28 lg:py-44">
        <div className="flex-1">
          <Reveal>
            <h2 className="font-display text-display-xl font-bold tracking-tight text-balance">
              Get in touch.
            </h2>
          </Reveal>

          <Reveal>
            <p className="mt-8 max-w-xl text-body-lg text-pretty text-paper/80">
              Looking for full-time or internship roles in AI/ML and systems
              engineering. Let&apos;s talk about what you&apos;re building.
            </p>
          </Reveal>

          {/* The email is the primary object */}
          <Reveal className="mt-14">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="mailto:yuvrajzende01@gmail.com"
                className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-hsec font-bold tracking-tight"
              >
                <span className="link-sweep">yuvrajzende01@gmail.com</span>
              </a>
              <CopyButton
                value="yuvrajzende01@gmail.com"
                className="inline-flex items-center rounded-full border border-paper/40 p-3 transition-colors duration-200 hover:bg-paper hover:text-cobalt active:translate-y-px"
              />
            </div>
          </Reveal>

          {/* Secondary channels */}
          <Reveal className="mt-16">
            <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="font-mono text-meta uppercase text-paper/60">
                  LinkedIn
                </dt>
                <dd className="mt-3">
                  <a
                    href="https://www.linkedin.com/in/yuvraj-zende-9142a82a5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2 text-body-lg"
                  >
                    <LinkedInMark className="size-4" />
                    yuvraj-zende
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-meta uppercase text-paper/60">
                  GitHub
                </dt>
                <dd className="mt-3">
                  <a
                    href="https://github.com/YuvrajZende"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2 text-body-lg"
                  >
                    <GithubMark className="size-4" />
                    github.com/YuvrajZende
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-meta uppercase text-paper/60">
                  LeetCode
                </dt>
                <dd className="mt-3">
                  <a
                    href="https://leetcode.com/u/yuvraj_zende/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2 text-body-lg"
                  >
                    <LeetCodeMark className="size-4" />
                    leetcode.com/u/yuvraj_zende
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-meta uppercase text-paper/60">
                  Phone
                </dt>
                <dd className="mt-3">
                  <a
                    href="tel:+918123583382"
                    className="link-sweep inline-flex items-center gap-2 text-body-lg"
                  >
                    <Phone aria-hidden className="size-4" />
                    +91 81235 83382
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-meta uppercase text-paper/60">
                  Location
                </dt>
                <dd className="mt-3 inline-flex items-center gap-2 text-body-lg text-paper/90">
                  <MapPin aria-hidden className="size-4" />
                  Vadodara, Gujarat
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-paper/25 pt-8 font-mono text-meta uppercase tabular-nums text-paper/70">
          <p>Yuvraj Zende, {new Date().getFullYear()}</p>
          <div className="flex items-center gap-x-6">
            <a
              href="https://www.linkedin.com/in/yuvraj-zende-9142a82a5"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="transition-opacity duration-150 hover:opacity-70"
            >
              <LinkedInMark className="size-4" />
            </a>
            <a
              href="https://github.com/YuvrajZende"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="transition-opacity duration-150 hover:opacity-70"
            >
              <GithubMark className="size-4" />
            </a>
            <a
              href="https://leetcode.com/u/yuvraj_zende/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="transition-opacity duration-150 hover:opacity-70"
            >
              <LeetCodeMark className="size-4" />
            </a>
          </div>
        </footer>
      </Container>
    </section>
  );
}
