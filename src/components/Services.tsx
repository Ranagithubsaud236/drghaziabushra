"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { services } from "@/config/services";
import { whatsappLink } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";

/** Duotone tints, in the same order as the reference cards. */
const tints = ["#7544E9", "#00BAFF", "#FF736E", "#FFAC00"];

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? services : services.slice(0, 4);
  const section = useRef<HTMLElement>(null);

  /**
   * Scroll-in entrance for each card: left-column cards slide in from the left,
   * right-column cards from the right; the photo wipes open and the text follows.
   * Re-runs when "View All" adds cards, animating only the new ones.
   */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-svc]:not([data-done])");
          cards.forEach((card) => card.setAttribute("data-done", ""));
          if ((ctx.conditions as { reduce: boolean }).reduce) {
            gsap.set(cards, { autoAlpha: 1 });
            return;
          }
          cards.forEach((card) => {
            const i = Number(card.dataset.svc);
            const fromLeft = i % 2 === 0;
            const media = card.querySelector("[data-svc-media]");
            const img = card.querySelector("img");
            const text = card.querySelectorAll("[data-svc-text] > *");
            // CSS hover transitions on transform would fight GSAP frame-by-frame: pause them during the entrance.
            const pauseCss = [card, img].filter(Boolean) as HTMLElement[];
            const tl = gsap.timeline({
              delay: (i % 2) * 0.15,
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
              onStart: () => pauseCss.forEach((el) => (el.style.transition = "none")),
              onComplete: () => pauseCss.forEach((el) => (el.style.transition = "")),
            });
            tl.fromTo(
              card,
              { autoAlpha: 0, x: fromLeft ? -110 : 110, rotate: fromLeft ? -2.5 : 2.5, scale: 0.96 },
              { autoAlpha: 1, x: 0, rotate: 0, scale: 1, duration: 1.2, ease: "expo.out", clearProps: "transform,rotate,scale" },
            )
              .fromTo(
                media,
                { clipPath: fromLeft ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut", clearProps: "clipPath" },
                0.1,
              )
              .fromTo(img, { scale: 1.45 }, { scale: 1, duration: 1.6, ease: "expo.out", clearProps: "transform,scale" }, 0.15)
              .fromTo(text, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out" }, 0.45);
          });
        },
      );
    },
    { scope: section, dependencies: [showAll] },
  );


  return (
    <section ref={section} id="services" className="overflow-hidden bg-white py-24 lg:py-28">
      <div className="container">
        <h2 data-split className="h2 text-center">
          What Medical Services <span className="hl">Do We Offer?</span>
        </h2>

        <div className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-2">
          {list.map((s, i) => {
            const tint = tints[i % tints.length];
            return (
              <article
                key={s.title}
                data-svc={i}
                className="shine group flex overflow-hidden border border-edge bg-white transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-card"
              >
                <div data-svc-media className="relative w-[38%] shrink-0 overflow-hidden" style={{ backgroundColor: tint }}>
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 190px, 38vw"
                    className="object-cover mix-blend-screen grayscale transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div data-svc-text className="flex flex-col justify-center p-6 sm:p-7">
                  <h3 className="text-[16px] font-bold text-navy">{s.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-6 text-body">{s.text}</p>
                  <a
                    href={whatsappLink(`Hello Dr. Ghazia Bushra's clinic, I would like to book an appointment for ${s.title}.`)}
                    target="_blank" rel="noopener noreferrer"
                    className="mt-4 text-[11px] font-bold uppercase tracking-[0.06em] transition-[letter-spacing] duration-300 hover:tracking-[0.12em]"
                    style={{ color: tint }}
                  >
                    Book This Service »
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className="btn-green">
            {showAll ? "Show Fewer Services «" : "View All Services »"}
          </button>
        </div>
      </div>
    </section>
  );
}
