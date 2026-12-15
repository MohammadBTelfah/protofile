import { Coffee, ArrowUpRight } from "lucide-react";
import { getGitHubStats } from "../../lib/github";
import GitHubStats from "../ui/GitHubStats";

const coffeeUrl = "https://ko-fi.com/mohammedtelfah";

export default async function Support() {
  const stats = await getGitHubStats();

  return (
    <section className="support-section" id="support">
      <div className="support-content">
        <div className="support-heading">
          <span className="support-label">Support</span>

          <h2>Enjoying my content?</h2>

          <p>
            Consider supporting my work with a coffee. Your support helps
            me continue building, learning, and creating better projects.
          </p>

          <a
            href={coffeeUrl}
            className="coffee-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Support me on Ko-fi"
          >
            <Coffee size={19} />
            <span>Support Me on Ko-fi</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {stats && <GitHubStats stats={stats} />}
      </div>
    </section>
  );
}
