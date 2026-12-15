"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import type { Locale } from "../../lib/i18n";

const techPaths = [
  {
    id: "left",
    d: "M -100 100 Q 300 520 650 280",
    text: "Redux — React Query — Zustand — Next.js — Node.js — Express.js — Prisma — Circle CI — ",
    duration: "32s",
  },
  {
    id: "center",
    d: "M 250 480 Q 750 -100 1250 480",
    text: "GitHub Actions — Git — NPM — Yarn — JavaScript — TypeScript — Java — HTML — CSS — ",
    duration: "40s",
  },
  {
    id: "right",
    d: "M 850 280 Q 1200 520 1600 100",
    text: "Next.js — React.js — Svelte — Tailwind CSS — Framer Motion — Bootstrap — Material UI — ",
    duration: "36s",
  },
];

function JordanFlag() {
  return (
    <div className="jordan-flag-wrap" aria-label="علم الأردن">
      <svg
        className="jordan-flag"
        viewBox="0 0 120 80"
        role="img"
        aria-label="Jordanian flag"
      >
        <defs>
          <clipPath id="flag-shape">
            <path d="M2 3 Q60 -2 118 8 L118 72 Q60 78 2 77 Z" />
          </clipPath>
        </defs>

        <g clipPath="url(#flag-shape)">
          <rect width="120" height="27" fill="#000000" />
          <rect y="27" width="120" height="27" fill="#ffffff" />
          <rect y="54" width="120" height="26" fill="#007A3D" />
          <path d="M2 3 L53 40 L2 77 Z" fill="#CE1126" />
          <polygon
            points="17,31 19,36 24,36 20,39 22,44 17,41 13,44 14,39 10,36 15,36"
            fill="#ffffff"
          />
        </g>
      </svg>
    </div>
  );
}

// كل حرف بأربع طبقات، كل طبقة إلها أنيميشن لحالها حتى ما يتعارضوا:
// slot = تفرّق الحروف مع السكرول، mask = المغناطيس مع الماوس،
// rise = طلوع الحرف وقت التحميل، hero-letter = تأثير الـ hover بالـ CSS
// Arabic letters that never join the letter after them.
const NON_JOINING = new Set(Array.from("اأإآدذرزوؤةء"));
const ZWJ = "‍";

// Each Arabic letter sits in its own span, which would break the joined
// script. Zero-width joiners on each side make every span keep the shape
// it has inside the word (initial, medial or final).
function shapeArabic(letters: string[]) {
  return letters.map((letter, index) => {
    const joinsBefore = index > 0 && !NON_JOINING.has(letters[index - 1]);
    const joinsAfter = index < letters.length - 1 && !NON_JOINING.has(letter);
    return (joinsBefore ? ZWJ : "") + letter + (joinsAfter ? ZWJ : "");
  });
}

// Rise timing, shared by the CSS rise (globals.css) and the GSAP scramble.
const RISE_START = 0.15;
const RISE_STAGGER = 0.06;
const SECOND_LINE = 0.35;

function HoverLetters({
  text,
  arabic = false,
  offset = 0,
}: {
  text: string;
  arabic?: boolean;
  offset?: number;
}) {
  const letters = Array.from(text);
  const shaped = arabic ? shapeArabic(letters) : letters;

  return (
    <>
      {shaped.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className="hero-letter-slot"
          aria-hidden="true"
        >
          <span className="hero-letter-mask">
            <span
              className="hero-letter-rise"
              style={{ "--rise-delay": `${RISE_START + offset + index * RISE_STAGGER}s` } as React.CSSProperties}
            >
              <span className="hero-letter" data-letter={letter}>
                {letter}
              </span>
            </span>
          </span>
        </span>
      ))}
    </>
  );
}

const MAGNET_RADIUS = 170;
const MAGNET_STRENGTH = 0.35;

const NAME = {
  en: { first: "MOHAMMAD", last: "TELFAH", firstLabel: "Mohammad", lastLabel: "Telfah" },
  ar: { first: "محمد", last: "طلفاح", firstLabel: "محمد", lastLabel: "طلفاح" },
};

export default function Hero({ locale }: { locale: Locale }) {
  const name = NAME[locale];
  const arabic = locale === "ar";
  const heroRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1) Intro. The letters rise with a CSS animation from the first
        // paint (globals.css), so the name doesn't wait for JavaScript.
        // GSAP adds the scramble on top, timed against that same clock.
        const elapsed = performance.now() / 1000;
        const intro = gsap.timeline();

        (["#hero-first", "#hero-last"] as const).forEach((line, lineIndex) => {
          const rises = gsap.utils.toArray<HTMLElement>(
            `${line} .hero-letter-rise`
          );

          // Scrambling letters that already landed looks like a glitch,
          // so skip it when the page hydrated late (slow devices).
          if (elapsed > 1.2) return;

          rises.forEach((rise, index) => {
            const letter = rise.querySelector<HTMLElement>(".hero-letter");
            if (!letter) return;

            intro.to(
              letter,
              {
                duration: 0.8,
                scrambleText: {
                  text: letter.dataset.letter ?? "",
                  chars: arabic ? "ابتثجحخسشصضطظعغفقكلمنهي" : "ABCDEFGHJKLMNOPQRSTUVWXYZ#%&",
                  speed: 0.6,
                },
                ease: "none",
              },
              Math.max(0, RISE_START + (lineIndex === 0 ? 0 : SECOND_LINE) + index * RISE_STAGGER - elapsed)
            );
          });
        });

        intro
          .from(
            ".jordan-flag-wrap",
            { y: -40, opacity: 0, rotation: -25, duration: 0.9, ease: "back.out(2)" },
            0.7
          )
          // Remove the mask once the rise is over, so hover / magnet
          // effects aren't clipped.
          .set(
            ".hero-letter-mask",
            { clipPath: "none" },
            Math.max(0, RISE_START + SECOND_LINE + 8 * RISE_STAGGER + 0.9 - elapsed)
          );

        // 2) Scroll: the two lines split apart and the letters scatter.
        const scroll = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        scroll
          .to("#hero-first", { xPercent: -18, ease: "none" }, 0)
          .to("#hero-last", { xPercent: 18, ease: "none" }, 0)
          .to(
            ".hero-letter-slot",
            {
              y: (index) => (index % 2 ? -1 : 1) * (40 + (index % 3) * 30),
              rotation: (index) => (index % 2 ? -1 : 1) * (8 + (index % 4) * 5),
              opacity: 0.15,
              ease: "none",
              stagger: { each: 0.02, from: "center" },
            },
            0
          )
          // Different elements than the intro tweens, so the two never fight.
          .to(".hero-sound", { opacity: 0, ease: "none" }, 0)
          .to(".hero-background", { opacity: 0.2, ease: "none" }, 0);
      });

      // 3) Magnetic letters (mouse / trackpad only).
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const group = nameRef.current;
          if (!group) return;

          const masks = gsap.utils.toArray<HTMLElement>(
            ".hero-letter-mask",
            group
          );

          const movers = masks.map((mask) => ({
            mask,
            x: gsap.quickTo(mask, "x", { duration: 0.45, ease: "power3.out" }),
            y: gsap.quickTo(mask, "y", { duration: 0.45, ease: "power3.out" }),
          }));

          const onMove = contextSafe!((event: PointerEvent) => {
            for (const { mask, x, y } of movers) {
              const rect = mask.getBoundingClientRect();
              const dx = event.clientX - (rect.left + rect.width / 2);
              const dy = event.clientY - (rect.top + rect.height / 2);
              const distance = Math.hypot(dx, dy);
              const pull = Math.max(0, 1 - distance / MAGNET_RADIUS);

              x(dx * MAGNET_STRENGTH * pull);
              y(dy * MAGNET_STRENGTH * pull);
            }
          });

          const onLeave = contextSafe!(() => {
            gsap.to(masks, {
              x: 0,
              y: 0,
              duration: 1.1,
              ease: "elastic.out(1, 0.35)",
              overwrite: true,
            });
          });

          group.addEventListener("pointermove", onMove);
          group.addEventListener("pointerleave", onLeave);

          return () => {
            group.removeEventListener("pointermove", onMove);
            group.removeEventListener("pointerleave", onLeave);
          };
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-background">
        <svg
          className="hero-orbit-text"
          viewBox="0 0 1500 700"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            {techPaths.map((item) => (
              <path key={item.id} id={`orbit-${item.id}`} d={item.d} />
            ))}
          </defs>

          {techPaths.map((item) => (
            <text key={item.id} className="orbit-label">
              <textPath href={`#orbit-${item.id}`}>
                {item.text}
                <animate
                  attributeName="startOffset"
                  from="0%"
                  to="-100%"
                  dur={item.duration}
                  repeatCount="indefinite"
                />
              </textPath>
            </text>
          ))}
        </svg>
      </div>

      <div className="hero-center">
        <div className="hero-sound">
          <JordanFlag />
        </div>

        <div ref={nameRef} className="hero-name-group">
          <h1 className="hero-name" id="hero-first" aria-label={name.firstLabel} dir={arabic ? "rtl" : "ltr"}>
            <HoverLetters text={name.first} arabic={arabic} />
          </h1>

          <h2 className="hero-surname" id="hero-last" aria-label={name.lastLabel} dir={arabic ? "rtl" : "ltr"}>
            <HoverLetters text={name.last} arabic={arabic} offset={SECOND_LINE} />
          </h2>
        </div>
      </div>
    </section>
  );
}