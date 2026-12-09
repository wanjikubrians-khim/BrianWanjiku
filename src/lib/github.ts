export interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
  topLanguages: { name: string; count: number }[];
  latestRepo: {
    name: string;
    url: string;
    updatedAt: string;
    language: string | null;
  } | null;
  fetchedLive: boolean;
}

const FALLBACK_STATS: GitHubStats = {
  publicRepos: 20,
  followers: 6,
  following: 5,
  topLanguages: [
    { name: "TypeScript", count: 4 },
    { name: "Python", count: 4 },
    { name: "JavaScript", count: 3 },
    { name: "HTML / CSS", count: 5 },
  ],
  latestRepo: {
    name: "RoamAfrica",
    url: "https://github.com/wanjikubrians-khim/RoamAfrica",
    updatedAt: "2026-12-09",
    language: "TypeScript",
  },
  fetchedLive: false,
};

interface GitHubUserResponse {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepoResponse {
  name: string;
  html_url: string;
  language: string | null;
  fork: boolean;
  pushed_at: string;
}

export async function getGitHubStats(username = "wanjikubrians-khim"): Promise<GitHubStats> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_STATS;
    }

    const user: GitHubUserResponse = await userRes.json();
    const repos: GitHubRepoResponse[] = await reposRes.json();

    const langCounts = new Map<string, number>();
    for (const repo of repos) {
      if (!repo.fork && repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const topLanguages = Array.from(langCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);

    const activeRepo = repos.find(
      (r) => !r.fork && r.name !== "BrianWanjiku" && r.name !== username
    );

    return {
      publicRepos: user.public_repos ?? FALLBACK_STATS.publicRepos,
      followers: user.followers ?? FALLBACK_STATS.followers,
      following: user.following ?? FALLBACK_STATS.following,
      topLanguages: topLanguages.length > 0 ? topLanguages : FALLBACK_STATS.topLanguages,
      latestRepo: activeRepo
        ? {
            name: activeRepo.name,
            url: activeRepo.html_url,
            updatedAt: activeRepo.pushed_at.slice(0, 10),
            language: activeRepo.language,
          }
        : FALLBACK_STATS.latestRepo,
      fetchedLive: true,
    };
  } catch {
    return FALLBACK_STATS;
  }
}
