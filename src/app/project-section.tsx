import { additionalRepositories, getProjectRepositories } from "./github-repositories";
import { Icon } from "./icons";
import { profile, projects } from "./portfolio";
import { ProjectGallery } from "./project-gallery";

export async function ProjectSection() {
  const repositories = await getProjectRepositories();
  const featuredProjects = projects.map((project) => ({
    ...project,
    source: project.repository ? repositories[project.repository]?.url : undefined,
  }));
  const moreProjects = additionalRepositories.flatMap(({ slug, title }) => {
    const repo = repositories[slug];
    return repo ? [{ title, ...repo }] : [];
  });

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <ProjectGallery projects={featuredProjects} />
      <div className="project-repositories">
        <div className="repository-heading">
          <h3>More on GitHub</h3>
          <a className="text-link" href={`${profile.github}?tab=repositories`}>
            All repositories <Icon name="upRight" size={15} />
          </a>
        </div>
        {moreProjects.length > 0 && (
          <ul className="repository-grid">
            {moreProjects.map(({ title, url, language }) => (
              <li key={url}>
                <a className="repository-link" href={url}>
                  <Icon name="github" size={20} />
                  <span><strong>{title}</strong>{language && <small>{language}</small>}</span>
                  <Icon name="upRight" size={17} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
