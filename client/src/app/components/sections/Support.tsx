import { Coffee, ArrowUpRight } from "lucide-react";
import { getGitHubStats } from "../../lib/github";
import GitHubStats from "../ui/GitHubStats";
import { dictionaries, type Locale } from "../../lib/i18n";

const coffeeUrl = "https://ko-fi.com/mohammedtelfah";

export default async function Support({ locale }: { locale: Locale }) {
  const stats = await getGitHubStats();
  const t = dictionaries[locale].support;

  return (
    <section className="support-section" id="support">
      <div className="support-content">
        <div className="support-heading">
          <span className="support-label">{t.label}</span>

          <h2>{t.heading}</h2>

          <p>{t.body}</p>

          <a
            href={coffeeUrl}
            className="coffee-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.buttonAria}
          >
            <Coffee size={19} />
            <span>{t.button}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {stats && <GitHubStats stats={stats} locale={locale} />}
      </div>
    </section>
  );
}
