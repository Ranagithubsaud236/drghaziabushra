"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/config/services";
import { whatsappLink } from "@/config/site";

/** Duotone tints, in the same order as the reference cards. */
const tints = ["#7544E9", "#00BAFF", "#FF736E", "#FFAC00"];

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? services : services.slice(0, 4);


  return (
    <section id="services" className="bg-white py-24 lg:py-28">
      <div className="container">
        <h2 data-split className="h2 text-center">
          What Medical Services <span className="hl">Do We Offer?</span>
        </h2>

        <div data-stagger className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-2">
          {list.map((s, i) => {
            const tint = tints[i % tints.length];
            return (
              <article
                key={s.title}
                className="shine group flex overflow-hidden border border-edge bg-white transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative w-[38%] shrink-0 overflow-hidden" style={{ backgroundColor: tint }}>
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 190px, 38vw"
                    className="object-cover mix-blend-screen grayscale transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-7">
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
