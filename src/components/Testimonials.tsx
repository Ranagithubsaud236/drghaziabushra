"use client";

import Image from "next/image";
import { useState } from "react";
import { Quote } from "lucide-react";
import { site } from "@/config/site";

/**
 * SAMPLE REVIEWS — not real patients. Replace with genuine, consented reviews,
 * then set `showTestimonialsInProduction: true` in config/site.ts.
 */
const reviews = [
  { name: "Ayesha K.", role: "Gynaecology patient", text: "I felt completely at ease. Every question was answered patiently and clearly.", avatar: "/images/avatar-1.jpg", x: 22, y: 30 },
  { name: "Sana M.", role: "New mother", text: "From the first scan to delivery, I always knew what was happening and why.", avatar: "/images/avatar-2.jpg", x: 41, y: 14 },
  { name: "Maryam R.", role: "Sexual health consultation", text: "Discreet, respectful and unhurried. Booking on WhatsApp was easy.", avatar: "/images/avatar-3.jpg", x: 63, y: 38 },
  { name: "Hina T.", role: "Fertility guidance", text: "The step-by-step plan and honest explanations gave us real clarity.", avatar: "/images/avatar-4.jpg", x: 75, y: 24 },
  { name: "Zara A.", role: "Antenatal care", text: "Calm, caring and always on time. I recommend the clinic to my friends.", avatar: "/images/avatar-5.jpg", x: 53, y: 62 },
  { name: "Nida F.", role: "Postnatal care", text: "Gentle support after my baby arrived, exactly when I needed it.", avatar: "/images/avatar-2.jpg", x: 31, y: 78 },
  { name: "Amna S.", role: "Well-woman check-up", text: "Thorough check-up and clear advice, without ever feeling rushed.", avatar: "/images/avatar-4.jpg", x: 80, y: 76 },
];

/** Low-resolution land mask for a dotted world map (60 × 21). */
const MAP = [
  "                                                            ",
  "         #######             ##      ###########            ",
  "     ###############       ####   ###################  ##   ",
  "   ##################     ##   ##########################   ",
  "    #################         ###########################   ",
  "      ##############        ##############################  ",
  "       ###########          ############################    ",
  "        #########          #######  ##################      ",
  "         #######          #########  ##############         ",
  "          #####           ##########   ##########           ",
  "           ###             #########    #######  #          ",
  "            ##              #######       ####   ##         ",
  "             ####           #######        ##     #         ",
  "              ######         #####          #      ##       ",
  "              #######        #####                ####      ",
  "               ######         ###                #######    ",
  "                #####         ##                 #######    ",
  "                ####                              #####     ",
  "                ###                                         ",
  "                ##                                          ",
  "                #                                           ",
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const isDev = process.env.NODE_ENV !== "production";
  if (!isDev && !site.showTestimonialsInProduction) return null;

  const r = reviews[active];

  return (
    <section id="testimonials" className="bg-white pb-24 lg:pb-28">
      <div className="container">
        <h2 data-split className="h2 mx-auto max-w-[480px] text-center">
          What Our Patients Say <br /> About Us Our <span className="hl">Testimonials</span>
        </h2>
        {isDev && !site.showTestimonialsInProduction && (
          <p className="mx-auto mt-3 w-fit rounded-full bg-orange/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-orange">
            Sample reviews — replace before launch (hidden in production)
          </p>
        )}

        <div data-reveal className="relative mx-auto mt-10 aspect-[60/21] max-w-[900px]">
          <svg viewBox="0 0 60 21" className="absolute inset-0 h-full w-full" aria-hidden>
            {MAP.flatMap((row, y) =>
              [...row].map((ch, x) => (ch === "#" ? <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r={0.42} fill="#E6EBF1" /> : null)),
            )}
          </svg>
          {reviews.map((rv, i) => (
            <button
              key={rv.name}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={`Review from ${rv.name}`}
              aria-pressed={active === i}
              className={`absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3px] transition-transform duration-300 sm:h-11 sm:w-11 ${
                active === i ? "scale-125 border-green" : "border-white hover:scale-110"
              } shadow-circle`}
              style={{ left: `${rv.x}%`, top: `${rv.y}%` }}
            >
              <Image src={rv.avatar} alt="" fill sizes="44px" className="object-cover" />
            </button>
          ))}
        </div>

        <figure aria-live="polite" className="mx-auto mt-8 max-w-xl text-center">
          <Quote className="mx-auto h-7 w-7 rotate-180 text-green" />
          <blockquote className="mt-3 text-[15px] italic leading-7 text-body">&ldquo;{r.text}&rdquo;</blockquote>
          <figcaption className="mt-3 text-[13px] font-bold text-navy">
            {r.name} <span className="font-normal text-body">· {r.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
