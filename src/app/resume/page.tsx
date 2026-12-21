import type { Metadata } from "next";
import { getProjectRepositories } from "@/app/github-repositories";
import { DownloadIcon, FileCvIcon } from "@/app/icons";
import { profile } from "@/app/portfolio";
import {
  awards,
  education,
  leadership,
  type ResumeEntry,
  resumePdf,
  resumeProjects,
  scholarship,
  skills,
  teaching,
  workExperience,
} from "@/app/resume-data";
import { ArrowLink } from "@/components/arrow-link";
import { buttonClass } from "@/components/button";
import { Section } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Résumé | Umang Goel",
  description:
    "Umang Goel’s résumé: computer science at BITS Pilani, Goa; software and AI engineering internships; projects in multi-agent systems, LLM routing and document OCR.",
};

function Points({ points }: { points: string[] }) {
  if (points.length === 0) return null;
  return (
    <ul className="list-disc space-y-1 pl-4 text-sm leading-6 text-pretty text-muted-foreground marker:text-muted-foreground/60">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

function Entry({ entry, source }: { entry: ResumeEntry; source?: string }) {
  const detail = [entry.subtitle, entry.meta].filter(Boolean).join(" · ");

  return (
    <article className="space-y-2 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-base font-normal text-primary">{entry.title}</h3>
        {entry.dates && <p className="text-sm text-muted-foreground tabular-nums">{entry.dates}</p>}
      </div>
      {detail && <p className="text-sm text-muted-foreground">{detail}</p>}
      <Points points={entry.points} />
      {source && (
        <ArrowLink href={source} size="xs">
          GitHub
        </ArrowLink>
      )}
    </article>
  );
}

function Entries({ entries, sources = {} }: { entries: ResumeEntry[]; sources?: Record<string, string | undefined> }) {
  return (
    <div className="divide-y divide-border">
      {entries.map((entry) => (
        <Entry key={entry.title} entry={entry} source={entry.repository ? sources[entry.repository] : undefined} />
      ))}
    </div>
  );
}

export default async function ResumePage() {
  const repositories = await getProjectRepositories();
  const sources = Object.fromEntries(Object.entries(repositories).map(([slug, repo]) => [slug, repo.url]));

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="mx-auto w-full max-w-screen-sm py-14">
        <section id="resume" aria-labelledby="resume-title" className="space-y-4 px-4 py-6">
          <h1 id="resume-title" className="font-heading text-2xl font-medium text-primary italic">
            résumé.
          </h1>
          <p className="text-sm leading-6 text-pretty text-muted-foreground">
            Education, work, projects and the rest, in one place. The PDF has the same content on a single page.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a data-button="" href={resumePdf} download className={buttonClass("default")}>
              <DownloadIcon />
              Download PDF
            </a>
            <a data-button="" href={resumePdf} target="_blank" rel="noreferrer" className={buttonClass("outline")}>
              <FileCvIcon />
              View PDF
            </a>
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <li>South Goa, India</li>
            <li>
              <ArrowLink href={`mailto:${profile.email}`} className="break-all">
                {profile.email}
              </ArrowLink>
            </li>
            <li>
              <ArrowLink href={profile.github}>GitHub</ArrowLink>
            </li>
            <li>
              <ArrowLink href={profile.linkedin}>LinkedIn</ArrowLink>
            </li>
          </ul>
        </section>

        <Section id="education" title="education.">
          <Entries entries={[education]} />
        </Section>
        <Section id="experience" title="experience.">
          <Entries entries={workExperience} />
        </Section>
        <Section id="projects" title="projects.">
          <Entries entries={resumeProjects} sources={sources} />
        </Section>
        <Section id="skills" title="skills.">
          <dl className="divide-y divide-border">
            {skills.map(({ label, items }) => (
              <div key={label} className="grid items-start gap-y-2 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm leading-5 text-muted-foreground">{label}</dt>
                <dd className="flex flex-wrap gap-1.5 sm:pl-4">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex h-5 items-center rounded-full bg-secondary px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section id="awards" title="awards.">
          <Points points={awards} />
        </Section>
        <Section id="scholarship" title="scholarship.">
          <Entries entries={[scholarship]} />
        </Section>
        <Section id="leadership" title="leadership.">
          <Entries entries={[leadership]} />
        </Section>
        <Section id="teaching" title="teaching.">
          <Entries entries={[teaching]} />
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}
