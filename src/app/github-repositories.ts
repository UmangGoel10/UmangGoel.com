import { cacheLife } from "next/cache";
import { githubUsername, profile, projects } from "./portfolio";

export const additionalRepositories = [
  { slug: "Local-Agent-Harness", title: "Local Agent Harness" },
  { slug: "LandDecodedOCR", title: "LandDecodedOCR" },
  { slug: "ChatGraph", title: "ChatGraph" },
];

type Repository = { url: string; language: string | null };

type GitHubRepository = {
  full_name: string;
  html_url: string;
  language: string | null;
  private: boolean;
};

const repositorySlugs = [
  ...projects.flatMap(({ repository }) => repository ? [repository] : []),
  ...additionalRepositories.map(({ slug }) => slug),
];

export async function getProjectRepositories(): Promise<Record<string, Repository>> {
  "use cache";

  const knownRepositories = new Map(
    repositorySlugs.map((slug) => [`${githubUsername}/${slug}`.toLowerCase(), slug]),
  );
  const repositories: Record<string, Repository> = {};
  const endpoint = new URL(`https://api.github.com/users/${githubUsername}/repos`);
  endpoint.search = new URLSearchParams({ type: "owner", per_page: "100" }).toString();

  try {
    const signal = AbortSignal.timeout(2500);
    let page = 1;

    while (true) {
      endpoint.searchParams.set("page", String(page));
      const response = await fetch(endpoint, {
        headers: { Accept: "application/vnd.github+json" },
        signal,
      });

      if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);

      const publicRepositories: GitHubRepository[] = await response.json();
      for (const repo of publicRepositories) {
        const slug = knownRepositories.get(repo.full_name.toLowerCase());
        if (slug && !repo.private) {
          repositories[slug] = { url: repo.html_url, language: repo.language };
        }
      }

      if (Object.keys(repositories).length === knownRepositories.size ||
          !response.headers.get("link")?.includes('rel="next"')) break;

      page += 1;
    }
  } catch {
    cacheLife("minutes");

    // These repository links were verified against GitHub's public listing.
    return Object.fromEntries(repositorySlugs.map((slug) => [
      slug, { url: `${profile.github}/${slug}`, language: null },
    ]));
  }

  cacheLife("hours");
  return repositories;
}
