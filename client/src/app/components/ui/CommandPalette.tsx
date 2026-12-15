"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  Hash,
  Languages,
  MessageCircle,
  SunMoon,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { dictionaries, homePath, type Locale } from "../../lib/i18n";
import { localizeProject, projects } from "../../lib/projects";
import { PROFILES, projectPath, slugify } from "../../lib/site";
import { CV_URL } from "../../lib/cv";
import { openTalk } from "../../lib/events";
import { toggleTheme } from "../../lib/theme";
import { getLenis, setScrollLocked } from "../layout/SmoothScroll";

export const OPEN_PALETTE = "portfolio:open-palette";

type Item = {
  id: string;
  group: "sections" | "projects" | "actions";
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
};

const SECTION_IDS = ["home", "projects", "experience", "principles", "resume", "support"] as const;

// Ctrl+K (or Cmd+K) opens a search over sections, projects and actions.
export default function CommandPalette({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].palette;
  const nav = dictionaries[locale].nav.links;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const onHome = pathname === homePath[locale];

  const items = useMemo<Item[]>(() => {
    const goToSection = (id: string) => {
      if (!onHome) {
        router.push(`${homePath[locale]}#${id}`);
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(target);
      else target.scrollIntoView({ behavior: "smooth" });
    };

    const sectionLabel = (id: (typeof SECTION_IDS)[number]) =>
      id === "home" ? t.home : id === "resume" ? t.resume : nav[id];

    const sections: Item[] = SECTION_IDS.map((id) => ({
      id: `section-${id}`,
      group: "sections",
      label: sectionLabel(id),
      icon: <Hash size={16} strokeWidth={1.5} />,
      run: () => goToSection(id),
    }));

    const projectItems: Item[] = projects.map((item) => {
      const project = localizeProject(item, locale);
      return {
        id: `project-${project.id}`,
        group: "projects",
        label: project.title,
        hint: project.shortDescription,
        icon: <BriefcaseBusiness size={16} strokeWidth={1.5} />,
        run: () => router.push(projectPath(locale, slugify(project.title))),
      };
    });

    const actions: Item[] = [
      {
        id: "cv",
        group: "actions",
        label: t.cv,
        icon: <FileText size={16} strokeWidth={1.5} />,
        run: () => {
          const link = document.createElement("a");
          link.href = CV_URL;
          link.download = "";
          link.click();
        },
      },
      // The contact form lives in the home page navbar.
      ...(onHome
        ? [
            {
              id: "contact",
              group: "actions" as const,
              label: t.contact,
              icon: <MessageCircle size={16} strokeWidth={1.5} />,
              run: () => window.setTimeout(openTalk, 50),
            },
          ]
        : []),
      {
        id: "theme",
        group: "actions",
        label: t.theme,
        icon: <SunMoon size={16} strokeWidth={1.5} />,
        run: () => toggleTheme(),
      },
      {
        id: "lang",
        group: "actions",
        label: t.lang,
        icon: <Languages size={16} strokeWidth={1.5} />,
        run: () => router.push(homePath[locale === "ar" ? "en" : "ar"]),
      },
      {
        id: "github",
        group: "actions",
        label: t.github,
        icon: <FaGithub size={15} />,
        run: () => window.open(PROFILES[0], "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        group: "actions",
        label: t.linkedin,
        icon: <FaLinkedin size={15} />,
        run: () => window.open(PROFILES[1], "_blank", "noopener,noreferrer"),
      },
    ];

    return [...sections, ...projectItems, ...actions];
  }, [locale, nav, onHome, router, t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint ?? ""}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  // Shortcut and the header button (via the OPEN_PALETTE event).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, onOpen);
    };
  }, []);

  // Focus the search on open, give focus back on close, pause page scroll.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    inputRef.current?.focus();
    return () => {
      setScrollLocked(false);
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Keep the highlighted row visible.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const choose = (item: Item | undefined) => {
    if (!item) return;
    close();
    item.run();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (results.length ? (index - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(results[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  };

  let lastGroup: Item["group"] | null = null;

  return (
    <div className="cp-backdrop" onMouseDown={close}>
      <div
        className="cp-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t.label}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <input
          ref={inputRef}
          className="cp-input"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls="cp-list"
          aria-activedescendant={results[active] ? `cp-${results[active].id}` : undefined}
          autoComplete="off"
          spellCheck={false}
        />

        <ul className="cp-list" id="cp-list" role="listbox" ref={listRef} data-lenis-prevent>
          {results.length === 0 && <li className="cp-empty">{t.empty}</li>}
          {results.map((item, index) => {
            const heading = item.group !== lastGroup ? t.groups[item.group] : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {heading && <div className="cp-group">{heading}</div>}
                <div
                  id={`cp-${item.id}`}
                  role="option"
                  aria-selected={index === active}
                  data-index={index}
                  className="cp-item"
                  onMouseMove={() => setActive(index)}
                  onClick={() => choose(item)}
                >
                  <span className="cp-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="cp-label">{item.label}</span>
                  {item.hint && <span className="cp-hint">{item.hint}</span>}
                  <ArrowRight size={14} strokeWidth={1.5} className="cp-arrow" aria-hidden="true" />
                </div>
              </li>
            );
          })}
        </ul>

        <div className="cp-footer" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {t.keys.move}
          </span>
          <span>
            <kbd>↵</kbd> {t.keys.open}
          </span>
          <span>
            <kbd>Esc</kbd> {t.keys.close}
          </span>
        </div>
      </div>
    </div>
  );
}
