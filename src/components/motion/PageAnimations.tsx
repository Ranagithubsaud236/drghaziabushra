"use client";

import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * One place for all scroll-driven animations. Components opt in with data attributes:
 *  data-hero-title          → hero headline, masked line-by-line reveal on load
 *  data-hero                → hero supporting elements, staggered fade-up on load
 *  data-hero-img            → hero image, curtain reveal on load
 *  data-split               → section heading, masked line reveal on scroll
 *  data-reveal="up|left|right" (+ data-delay) → fade/slide in on scroll
 *  data-stagger             → children fade up one after another on scroll
 *  data-img="left|right|up" → image curtain reveal from that side, with zoom-out
 *  data-parallax            → gentle vertical drift while scrolling
 *  data-float               → slow ambient floating (decorative shapes)
 */
export default function PageAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
      (ctx) => {
        const { reduce } = ctx.conditions as { reduce: boolean };
        const hidden = "[data-hero], [data-hero-title], [data-split], [data-reveal], [data-img], [data-stagger] > *";

        if (reduce) {
          gsap.set(hidden, { autoAlpha: 1 });
          return;
        }

        /* ---------- Hero (on load) ---------- */
        const heroTl = gsap.timeline({ delay: 0.15 });

        const heroImg = document.querySelector<HTMLElement>("[data-hero-img]");
        if (heroImg) {
          // Reveal, then clear every inline style so the photo renders at full sharpness.
          heroTl.fromTo(
            heroImg,
            { clipPath: "inset(0% 0% 0% 100%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut", clearProps: "clipPath" },
            0,
          );
          const img = heroImg.querySelector("img");
          if (img)
            heroTl.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "expo.out", clearProps: "transform,scale" }, 0.2);
        }

        const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
        if (heroTitle) {
          SplitText.create(heroTitle, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit(self) {
              gsap.set(heroTitle, { autoAlpha: 1 });
              return gsap.from(self.lines, { yPercent: 115, duration: 1.5, stagger: 0.12, delay: 0.45 });
            },
          });
        }

        heroTl.fromTo(
          "[data-hero]",
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.1 },
          0.85,
        );

        /* ---------- Section headings ---------- */
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { autoAlpha: 1 });
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.3,
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            },
          });
        });

        /* ---------- Generic reveals ---------- */
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const dir = el.dataset.reveal;
          const from = dir === "left" ? { x: -70 } : dir === "right" ? { x: 70 } : { y: 40 };
          gsap.fromTo(
            el,
            { autoAlpha: 0, ...from },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 1.4,
              delay: Number(el.dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
          const items = Array.from(group.children) as HTMLElement[];
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 50, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 1.2,
              stagger: 0.12,
              ease: "expo.out",
              clearProps: "transform,scale",
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
              // Pause CSS hover transitions so they don't fight GSAP while it animates.
              onStart: () => items.forEach((el) => (el.style.transition = "none")),
              onComplete: () => items.forEach((el) => (el.style.transition = "")),
            },
          );
        });

        /* ---------- Images: curtain reveal from opposite sides ---------- */
        const clipFrom: Record<string, string> = {
          left: "inset(0% 100% 0% 0%)",
          right: "inset(0% 0% 0% 100%)",
          up: "inset(100% 0% 0% 0%)",
        };
        gsap.utils.toArray<HTMLElement>("[data-img]").forEach((el) => {
          const img = el.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } });
          tl.fromTo(
            el,
            { autoAlpha: 1, clipPath: clipFrom[el.dataset.img ?? "up"] ?? clipFrom.up },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath" },
          );
          if (img)
            tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 2, ease: "expo.out", clearProps: "transform,scale" }, 0.1);
        });

        /* ---------- Parallax + ambient float ---------- */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? 18 : -18,
            x: i % 2 ? -8 : 8,
            rotation: i % 2 ? -8 : 8,
            duration: 5 + i * 1.3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      },
    );
  });

  return null;
}
