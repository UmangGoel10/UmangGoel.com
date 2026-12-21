import { getProjectRepositories } from "@/app/github-repositories";
import { ArrowUpRight } from "@/app/icons";
import { profile, projects } from "@/app/portfolio";
import { ArrowLink } from "@/components/arrow-link";
import { buttonClass } from "@/components/button";
import { Section } from "@/components/section";

export async function Projects() {
  const repositories = await getProjectRepositories();

  return (
    <Section id="projects" title="projects.">
      <ul className="divide-y divide-border">
        {projects.map((project) => {
          const source = project.repository ? repositories[project.repository]?.url : undefined;

          return (
            <li key={project.title} data-project={project.title} className="space-y-1 py-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-normal text-primary">{project.title}</h3>
                {source && (
                  <div data-role="links" className="flex shrink-0 items-center gap-1.5">
                    <ArrowLink href={source} size="xs">
                      GitHub
                    </ArrowLink>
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
