"use client";

import { useEffect, useRef, useState } from "react";
import { Moon } from "lucide-react";
import { dateLocale, dictionaries, type Locale } from "../../lib/i18n";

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

export default function Terminal({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].terminal;
  const quote = t.quote;
  const [displayedText, setDisplayedText] = useState("");
  const [loginTime, setLoginTime] = useState(t.loading);
  const [hasEntered, setHasEntered] = useState(false);

  const terminalRef = useRef<HTMLDivElement>(null);

  // تحديث وقت الدخول وبدء الكتابة عند ظهور التيرمنال على الشاشة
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

  // بدء الكتابة عند الوصول للتيرمنال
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

          <Moon size={18} className="terminal-moon" />
        </div>

        <div className="terminal-body">
          <p className="terminal-login">{t.login(loginTime)}</p>

          <p className="terminal-command" dir="ltr">
            <span className="terminal-user">user@machine:~$</span>{" "}
            <span className="terminal-fortune">
              fortune MohammadTelfah.fortune
            </span>
          </p>

          <p className="terminal-output">
            {displayedText}
            {hasEntered && displayedText.length < quote.length && (
              <span className="terminal-cursor" />
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
