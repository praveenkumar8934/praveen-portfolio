import { profile } from "@/data/portfolio";
type Repo = {
  name: string;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  fork: boolean;
};
async function github<T>(path: string): Promise<T> {
  const result = await fetch(
    "https://api.github.com/users/" + profile.github.split("/").pop() + path,
    {
      headers: process.env.GITHUB_TOKEN
        ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN }
        : {},
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    },
  );
  if (!result.ok) throw Error("GitHub unavailable");
  return result.json();
}
export default async function Github() {
  const result = await Promise.all([
    github<{ followers: number; public_repos: number }>(""),
    github<Repo[]>("/repos?per_page=100&sort=updated"),
    github<{ type: string; repo: { name: string }; created_at: string }[]>(
      "/events/public?per_page=3",
    ).catch(() => []),
  ]).catch(() => null);
  if (!result)
    return (
      <p>
        GitHub statistics are unavailable.{" "}
        <a href={profile.github}>Browse public repositories ↗</a>
      </p>
    );
  const [user, repos, events] = result;
  const own = repos.filter((r) => !r.fork),
    languages = new Map<string, number>();
  for (const r of own)
    if (r.language)
      languages.set(r.language, 1 + (languages.get(r.language) || 0));
  return (
    <div className="panel">
      <div className="trio">
        {[
          user.public_repos + " public repositories",
          user.followers + " followers",
          own.reduce((s, r) => s + r.stargazers_count, 0) + " stars",
        ].map((x) => (
          <h3 key={x}>{x}</h3>
        ))}
      </div>
      <p>Primary languages by repository</p>
      <div className="tags">
        {[...languages]
          .sort((a, b) => b[1] - a[1])
          .map(([k, v]) => (
            <span key={k}>
              {k} · {v}
            </span>
          ))}
      </div>
      <h3>Public repositories</h3>
      <div className="tags">
        {own
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .map((r) => (
            <a key={r.name} href={r.html_url}>
              {r.name} ↗
            </a>
          ))}
      </div>
      <h3>Recent activity</h3>
      {events.length ? (
        events.map((e, i) => (
          <p key={i}>
            {e.created_at.slice(0, 10)} · {e.type.replace("Event", "")} ·{" "}
            {e.repo.name}
          </p>
        ))
      ) : (
        <p>No recent activity available.</p>
      )}
    </div>
  );
}
