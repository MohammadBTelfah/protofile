import { cacheLife } from "next/cache";

const GITHUB_USER = "MohammadBTelfah";
const API = "https://api.github.com";

export type LanguageShare = {
  name: string;
  percent: number;
};

export type RecentRepo = {
  name: string;
  url: string;
  language: string | null;
  pushedAt: string;
};

export type GitHubStats = {
  profileUrl: string;
  publicRepos: number;
  languageCount: number;
  memberSince: number;
  lastPushAt: string | null;
  languages: LanguageShare[];
  recentRepos: RecentRepo[];
};

type RawRepo = {
  name: string;
  html_url: string;
  fork: boolean;
  language: string | null;
  pushed_at: string;
  languages_url: string;
};

const isString = (value: unknown): value is string => typeof value === "string";

// Validate the parts of the GitHub response we use, so a changed or
// unexpected payload can never reach the page.
function parseRepo(value: unknown): RawRepo | null {
  if (!value || typeof value !== "object") return null;
  const repo = value as Record<string, unknown>;

  if (
    !isString(repo.name) ||
    !isString(repo.html_url) ||
    !repo.html_url.startsWith("https://github.com/") ||
    typeof repo.fork !== "boolean" ||
    !(repo.language === null || isString(repo.language)) ||
    !isString(repo.pushed_at) ||
    !isString(repo.languages_url) ||
    !repo.languages_url.startsWith(`${API}/`)
  ) {
    return null;
  }

  return repo as unknown as RawRepo;
}

async function githubJson(url: string): Promise<unknown> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  // Optional: a read-only token in .env raises the API rate limit.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(url, {
    headers,
    // A slow API must not hold up the page; the section hides on failure.
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} for ${url}`);
  }

  return response.json();
}

export async function getGitHubStats(): Promise<GitHubStats | null> {
  "use cache";
  cacheLife("hours");

  try {
    const [user, reposRaw] = await Promise.all([
      githubJson(`${API}/users/${GITHUB_USER}`),
      githubJson(`${API}/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`),
    ]);

    if (!user || typeof user !== "object" || !Array.isArray(reposRaw)) {
      return null;
    }

    const profile = user as Record<string, unknown>;
    const repos = reposRaw
      .map(parseRepo)
      .filter((repo): repo is RawRepo => repo !== null)
      // Skip forks and the profile README repo.
      .filter((repo) => !repo.fork && repo.name !== GITHUB_USER);

    // Language share by bytes of code across all own repos.
    const byteTotals = new Map<string, number>();
    const languageMaps = await Promise.all(
      repos.map((repo) => githubJson(repo.languages_url).catch(() => ({})))
    );

    for (const map of languageMaps) {
      if (!map || typeof map !== "object") continue;

      for (const [language, bytes] of Object.entries(map)) {
        if (typeof bytes === "number" && bytes > 0) {
          byteTotals.set(language, (byteTotals.get(language) ?? 0) + bytes);
        }
      }
    }

    const totalBytes = [...byteTotals.values()].reduce((a, b) => a + b, 0);
    const sorted = [...byteTotals.entries()].sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, 5);
    const otherBytes = sorted.slice(5).reduce((sum, [, bytes]) => sum + bytes, 0);

    const languages: LanguageShare[] = totalBytes
      ? [
          ...top.map(([name, bytes]) => ({
            name,
            percent: (bytes / totalBytes) * 100,
          })),
          ...(otherBytes
            ? [{ name: "Other", percent: (otherBytes / totalBytes) * 100 }]
            : []),
        ]
      : [];

    const createdAt = isString(profile.created_at)
      ? new Date(profile.created_at).getFullYear()
      : new Date().getFullYear();

    return {
      profileUrl: `https://github.com/${GITHUB_USER}`,
      publicRepos:
        typeof profile.public_repos === "number"
          ? profile.public_repos
          : repos.length,
      languageCount: byteTotals.size,
      memberSince: createdAt,
      lastPushAt: repos[0]?.pushed_at ?? null,
      languages,
      recentRepos: repos.slice(0, 3).map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        language: repo.language,
        pushedAt: repo.pushed_at,
      })),
    };
  } catch (error) {
    // Retry soon instead of caching the failure for hours.
    cacheLife("minutes");
    // Expected when the API is rate limited: the section hides itself, so a
    // warning is enough (console.error would open the Next.js dev overlay).
    console.warn(
      "GitHub stats unavailable:",
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
