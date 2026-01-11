import { Navbar } from "@/components/Navbar";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { Timeline } from "@/components/Timeline";
import { ProjectCard } from "@/components/ProjectCard";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

export default function Page() {
  return (
    <>
      <Navbar />

      <main>
        <Container className="py-10 sm:py-14">
          <div className="rounded-3xl border border-zinc-200 bg-gradient-to-b from-zinc-50 to-white p-6 shadow-soft dark:border-zinc-800 dark:from-zinc-950 dark:to-zinc-950 sm:p-8">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              {profile.location}
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {profile.headline}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-700 dark:text-zinc-200">
              {profile.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {profile.keywords.map((k) => (
                <Badge key={k}>{k}</Badge>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:opacity-90 dark:bg-zinc-200 dark:text-zinc-900"
              >
                Contact
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-5 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                LinkedIn
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-5 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                GitHub
              </a>
            </div>
          </div>

          <Section
            id="about"
            title="About"
            subtitle="A short snapshot of what I focus on."
          >
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-200">
                AI engineer and full-stack developer focused on reliability. I
                build evaluation rubrics, edge-case tests, and verification
                steps that keep LLM outputs consistent and safe. I turn insights
                into production systems: APIs, dashboards, and pipelines - so
                improvements are measurable and reproducible.
              </p>
            </div>
          </Section>

          <Section
            id="skills"
            title="Core Skills"
            subtitle="The areas I use most in real projects."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <CardList
                title="Evaluation & Safety"
                items={profile.skills.slice(0, 6)}
              />
              <CardList title="Engineering Toolkit" items={profile.tech} chips />
            </div>
          </Section>

          <Section
            id="experience"
            title="Experience"
            subtitle="Roles and impact."
          >
            <Timeline items={profile.experience} />
          </Section>

          <Section
            id="projects"
            title="Selected Projects"
            subtitle="A few things I like to build around evaluation and reliability."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {profile.projects.map((p) => (
                <ProjectCard key={p.title} {...p} />
              ))}
            </div>
          </Section>

          <Section
            id="contact"
            title="Contact"
            subtitle="Best way to reach me."
          >
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Email
                  </p>
                  <a
                    className="text-sm font-medium hover:underline"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Phone
                  </p>
                  <a
                    className="text-sm font-medium hover:underline"
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`mailto:${profile.email}?subject=Project%20Inquiry&body=Hi%20Tasnim%2C%0A%0A`}
                  className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:opacity-90 dark:bg-zinc-200 dark:text-zinc-900"
                >
                  Email me
                </a>

                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-5 py-2 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
                >
                  Message on LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <MiniCard
                title="Education"
                items={profile.education.map((e) => e.title)}
              />
              <MiniCard title="Certifications" items={profile.certifications} />
              <MiniCard title="Languages" items={profile.languages} />
            </div>
          </Section>
        </Container>
      </main>

      <Footer />
    </>
  );
}

function CardList({
  title,
  items,
  chips
}: {
  title: string;
  items: string[];
  chips?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-semibold">{title}</h3>

      {chips ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((it) => (
            <Badge key={it}>{it}</Badge>
          ))}
        </div>
      ) : (
        <ul className="mt-4 list-disc space-y-2 ps-5 text-sm text-zinc-700 dark:text-zinc-200">
          {items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MiniCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
        {items.map((it) => (
          <li key={it}>• {it}</li>
        ))}
      </ul>
    </div>
  );
}