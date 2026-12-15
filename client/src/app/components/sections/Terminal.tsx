"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { dateLocale, dictionaries, homePath, type Locale } from "../../lib/i18n";
import { localizeProject, projects } from "../../lib/projects";
import { PROFILES, projectPath, slugify } from "../../lib/site";
import { CV_URL } from "../../lib/cv";
import { openTalk } from "../../lib/events";
import { THEME_EVENT, getTheme, toggleTheme } from "../../lib/theme";

const getLoginTime = (locale: Locale) => {
  const now = new Date();

  const formattedDate = now.toLocaleDateString(dateLocale[locale], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const formattedTime = now.toLocaleTimeString(dateLocale[locale], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  return `${formattedDate} ${formattedTime}`;
};

const SKILLS = {
  frontend: "React.js, Next.js, TypeScript, Tailwind CSS",
  backend: "Node.js, Express.js, REST APIs",
  mobile: "Flutter, Dart",
  databases: "MongoDB, MySQL, PostgreSQL, Firestore",
} as const;

const COMMANDS = ["help", "about", "projects", "skills", "cv", "contact", "social", "lang", "theme", "clear"] as const;

type Entry = { id: number; command: string; output: ReactNode };

export default function Terminal({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].terminal;
  const quote = t.quote;
  const [displayedText, setDisplayedText] = useState("");
  const [loginTime, setLoginTime] = useState(t.loading);
  const [hasEntered, setHasEntered] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isDark, setIsDark] = useState(false);

  const terminalRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);

  const typingDone = hasEntered && displayedText.length >= quote.length;

  // Start the login line and the typing once the terminal is on screen.
  useEffect(() => {
    const terminal = terminalRef.current;

    if (!terminal) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoginTime(getLoginTime(locale));
          setHasEntered(true);

          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(terminal);

    return () => observer.disconnect();
  }, [locale]);

  useEffect(() => {
    if (!hasEntered) return;

    let index = 0;

    const typing = setInterval(() => {
      index++;

      setDisplayedText(quote.slice(0, index));

      if (index >= quote.length) {
        clearInterval(typing);
      }
    }, 35);

    return () => clearInterval(typing);
  }, [hasEntered, quote]);

  // Keep the moon/sun icon in step with the theme, wherever it changes.
  useEffect(() => {
    const sync = () => setIsDark(getTheme() === "dark");
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  // Newest output stays in view.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [entries]);

  const history = entries.map((entry) => entry.command).filter(Boolean);

  function respond(raw: string): ReactNode | "clear" {
    const [name] = raw.toLowerCase().split(/\s+/);

    switch (name) {
      case "help":
        return (
          <ul className="terminal-list">
            {COMMANDS.map((command) => (
              <li key={command}>
                <span className="terminal-key">{command}</span>
                <span className="terminal-desc">{t.help[command]}</span>
              </li>
            ))}
          </ul>
        );
      case "about":
      case "whoami":
        return <p className="terminal-output">{t.about}</p>;
      case "projects":
      case "ls":
        return (
          <ul className="terminal-list">
            {projects.map((item) => {
              const project = localizeProject(item, locale);
              return (
                <li key={project.id}>
                  <Link href={projectPath(locale, slugify(project.title))} className="terminal-key terminal-link">
                    {project.title}
                  </Link>
                  <span className="terminal-desc">{project.shortDescription}</span>
                </li>
              );
            })}
          </ul>
        );
      case "skills":
        return (
          <ul className="terminal-list">
            {(Object.keys(SKILLS) as (keyof typeof SKILLS)[]).map((group) => (
              <li key={group}>
                <span className="terminal-key">{t.skillGroups[group]}</span>
                <span className="terminal-desc" dir="ltr">
                  {SKILLS[group]}
                </span>
              </li>
            ))}
          </ul>
        );
      case "cv": {
        const link = document.createElement("a");
        link.href = CV_URL;
        link.download = "";
        link.click();
        return <p className="terminal-output">{t.cv}</p>;
      }
      case "contact":
        window.setTimeout(openTalk, 300);
        return <p className="terminal-output">{t.contact}</p>;
      case "social":
        return (
          <ul className="terminal-list">
            {PROFILES.map((url) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="terminal-link" dir="ltr">
                  {url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </a>
              </li>
            ))}
          </ul>
        );
      case "lang":
        window.setTimeout(() => {
          window.location.href = homePath[locale === "ar" ? "en" : "ar"];
        }, 400);
        return <p className="terminal-output">{t.lang}</p>;
      case "theme":
        return <p className="terminal-output">{t.theme(toggleTheme() === "dark")}</p>;
      case "sudo":
        return <p className="terminal-output">{t.sudo}</p>;
      case "clear":
        return "clear";
      default:
        return <p className="terminal-output terminal-error">{t.notFound(name)}</p>;
    }
  }

  function run(event: React.FormEvent) {
    event.preventDefault();
    const command = value.trim();
    setValue("");
    setHistoryIndex(-1);

    if (!command) {
      setEntries((current) => [...current, { id: nextId.current++, command: "", output: null }]);
      return;
    }

    const output = respond(command);
    if (output === "clear") {
      setEntries([]);
      return;
    }
    setEntries((current) => [...current, { id: nextId.current++, command, output }]);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (history.length === 0) return;
      event.preventDefault();
      const step = event.key === "ArrowUp" ? 1 : -1;
      const next = Math.min(Math.max(historyIndex + step, -1), history.length - 1);
      setHistoryIndex(next);
      setValue(next === -1 ? "" : history[history.length - 1 - next]);
    }

    // Tab completes a command name.
    if (event.key === "Tab" && value.trim()) {
      const match = COMMANDS.find((command) => command.startsWith(value.trim().toLowerCase()));
      if (match) {
        event.preventDefault();
        setValue(match);
      }
    }
  }

  return (
    <section className="terminal-section">
      <div className="terminal-grid" />
      <div className="terminal-glow" />

      <div className="terminal-window" ref={terminalRef}>
        <div className="terminal-header">
          <div className="terminal-controls">
            <span className="terminal-dot red" />
            <span className="terminal-dot yellow" />
            <span className="terminal-dot green" />
          </div>

          <span className="terminal-title">{t.title}</span>

          <button
            type="button"
            className="terminal-moon"
            onClick={toggleTheme}
            aria-label={t.help.theme}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Clicking anywhere in the body puts the cursor in the prompt. */}
        <div
          className="terminal-body"
          ref={bodyRef}
          data-lenis-prevent
          onClick={() => {
            if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
          }}
        >
          <p className="terminal-login">{t.login(loginTime)}</p>

          <p className="terminal-command" dir="ltr">
            <span className="terminal-user">user@machine:~$</span>{" "}
            <span className="terminal-fortune">
              fortune MohammadTelfah.fortune
            </span>
          </p>

          <p className="terminal-output">
            {displayedText}
            {hasEntered && !typingDone && (
              <span className="terminal-cursor" />
            )}
          </p>

          {typingDone && (
            <>
              <p className="terminal-login terminal-hint">{t.hint}</p>

              <div aria-live="polite">
                {entries.map((entry) => (
                  <div key={entry.id} className="terminal-entry">
                    <p className="terminal-command" dir="ltr">
                      <span className="terminal-user">user@machine:~$</span> {entry.command}
                    </p>
                    {entry.output}
                  </div>
                ))}
              </div>

              <form className="terminal-prompt" dir="ltr" onSubmit={run}>
                <label htmlFor="terminal-input" className="terminal-user">
                  user@machine:~$
                </label>
                <input
                  id="terminal-input"
                  ref={inputRef}
                  className="terminal-input"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={onKeyDown}
                  aria-label={t.inputLabel}
                  placeholder="help"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={80}
                />
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
