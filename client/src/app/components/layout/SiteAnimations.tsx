"use client";

import { useEffect } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, ScrollTrigger } from "../../lib/gsap";

gsap.registerPlugin(SplitText);

// Entrance tweens end by removing their inline styles, so the existing CSS
// hover transforms and transitions keep working exactly as before.
const CLEAR = "transform,opacity,visibility,transition";

/**
 * Scroll-driven animations for every section. The hero has its own
 * animations in Hero.tsx; this only handles everything below it.
 */
export default function SiteAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];

        // Header and floating navbar slide in on load.
        gsap.from(".site-header", {
          y: -60,
          opacity: 0,
          duration: 0.9,
          delay: 0.9,
          ease: "power3.out",
          clearProps: CLEAR,
        });

        gsap.from(".floating-navbar", {
          y: 120,
          opacity: 0,
          duration: 1,
          delay: 1.1,
          ease: "expo.out",
          clearProps: CLEAR,
        });

        // About: the intro line rises, then the big text "fills in" word
        // by word as you scroll through it.
        gsap.from(".about-intro", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".about-section", start: "top 75%" },
        });

        // aria "none": the words stay readable as normal text, and no
        // aria-label lands on the <p> (not allowed there).
        const aboutText = SplitText.create(".about-title, .about-description", {
          type: "words",
          aria: "none",
        });
        splits.push(aboutText);

        gsap.fromTo(
          aboutText.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: ".about-container",
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );

        gsap.from(".about-fact", {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".about-facts", start: "top 85%" },
        });

        // Terminal window tilts up into place.
        gsap.from(".terminal-window", {
          y: 80,
          rotationX: 18,
          scale: 0.92,
          opacity: 0,
          transformPerspective: 1200,
          transformOrigin: "50% 100%",
          duration: 1.1,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".terminal-section", start: "top 70%" },
        });

        // Big section headings: characters rise from behind a mask.
        // Arabic letters join, so Arabic headings split by word instead.
        const byWord = document.documentElement.lang === "ar";

        gsap.utils
          .toArray<HTMLElement>(
            ".projects-heading h2, .principles-title, .experience-heading, .resume-heading, .support-heading h2"
          )
          .forEach((heading) => {
            const split = SplitText.create(heading, {
              type: byWord ? "words" : "chars",
              mask: byWord ? "words" : "chars",
            });
            splits.push(split);

            gsap.from(byWord ? split.words : split.chars, {
              yPercent: 110,
              duration: 0.8,
              ease: "expo.out",
              stagger: 0.035,
              scrollTrigger: { trigger: heading, start: "top 85%" },
            });
          });

        // Project cards appear in batches as they enter the viewport.
        gsap.set(".project-card", { opacity: 0, y: 60 });
        ScrollTrigger.batch(".project-card", {
          start: "top 88%",
          once: true,
          onEnter: (cards) =>
            gsap.to(cards, {
              opacity: 1,
              y: 0,
              transition: "none",
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.1,
              clearProps: CLEAR,
            }),
        });

        gsap.from(".projects-github-link", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".projects-github-link", start: "top 92%" },
        });

        // Principles: cards flip up one after another.
        gsap.from(".principle-card", {
          y: 70,
          rotation: (index) => (index % 2 ? 4 : -4),
          opacity: 0,
          transition: "none",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".principles-grid", start: "top 80%" },
        });

        // Experience: the slider grows in, the arrows slide from the sides.
        gsap.from(".experience-slider", {
          scale: 0.94,
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".experience-slider-wrapper", start: "top 78%" },
        });

        gsap.from(".experience-nav-left", {
          x: -40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".experience-slider-wrapper", start: "top 78%" },
        });

        gsap.from(".experience-nav-right", {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".experience-slider-wrapper", start: "top 78%" },
        });

        // Resume: text fades up, the sheet lands on its stack at an angle.
        gsap.from(".resume-label, .resume-body, .resume-actions, .resume-meta", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".resume-content", start: "top 78%" },
        });

        gsap.from(".resume-stack", {
          y: 80,
          rotation: -8,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".resume-content", start: "top 78%" },
        });

        // Support: label, text and the coffee button.
        gsap.from(".support-label, .support-heading p", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".support-heading", start: "top 80%" },
        });

        gsap.from(".coffee-button", {
          scale: 0.6,
          opacity: 0,
          transition: "none",
          duration: 0.9,
          ease: "elastic.out(1, 0.5)",
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".coffee-button", start: "top 90%" },
        });

        // Footer: social icons pop in.
        gsap.from(".footer-socials > a", {
          y: 30,
          scale: 0.5,
          opacity: 0,
          transition: "none",
          duration: 0.7,
          ease: "back.out(2.2)",
          stagger: 0.07,
          clearProps: CLEAR,
          scrollTrigger: { trigger: ".footer", start: "top 90%" },
        });

        // Images and fonts can shift layout after load; re-measure.
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);

        return () => {
          window.removeEventListener("load", refresh);
          splits.forEach((split) => split.revert());
        };
      });
    }, document.body);

    return () => ctx.revert();
  }, []);

  return null;
}
