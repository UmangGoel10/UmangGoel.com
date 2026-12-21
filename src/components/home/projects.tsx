import { getProjectRepositories } from "@/app/github-repositories";
import { ArrowUpRight } from "@/app/icons";
import { profile, projects } from "@/app/portfolio";
import { buttonClass } from "@/components/button";
import { PreviewLink } from "@/components/link-preview";
import { Section } from "@/components/section";
import { getLinkPreview } from "@/lib/link-preview";

export async function Projects() {
  const repositories = await getProjectRepositories();
  const sources = projects.map((project) => (project.repository ? repositories[project.repository]?.url : undefined));
  const previews = await Promise.all(sources.map((source) => (source ? getLinkPreview(source) : null)));

  return (
    <Section id="projects" title="projects.">
      <ul className="divide-y divide-border">
        {projects.map((project, index) => {
          const source = sources[index];
          const preview = previews[index];

          return (
            <li key={project.title} data-project={project.title} className="space-y-1 py-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-normal text-primary">{project.title}</h3>
                {source && preview && (
                  <div data-role="links" className="flex shrink-0 items-center gap-1.5">
                    <PreviewLink href={source} preview={preview} variant="arrow" size="xs" side="bottom">
                      GitHub
                    </PreviewLink>
                  </div>
                )}
              </div>
              <p data-role="body" className="text-sm text-pretty text-muted-foreground">
                {project.summary}
              </p>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex justify-center">
        <a
          data-button=""
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className={buttonClass("secondary", "sm")}
        >
          View all
          <ArrowUpRight />
        </a>
      </div>
    </Section>
  );
}
