"use client";

import { useState } from "react";

const months = [
  { weeks: "Weeks 1–4", text: "Fertilisation and implantation. Confirm your pregnancy and start a daily folic acid supplement." },
  { weeks: "Weeks 5–8", text: "Baby's heartbeat begins. Time for your first antenatal visit and a dating scan." },
  { weeks: "Weeks 9–13", text: "Major organs are forming. First-trimester screening is discussed." },
  { weeks: "Weeks 14–17", text: "Energy often returns. Routine check-up and blood tests." },
  { weeks: "Weeks 18–22", text: "You may feel the first flutters. The detailed anatomy scan is usually done now." },
  { weeks: "Weeks 23–27", text: "Rapid growth. Screening for gestational diabetes and blood pressure checks." },
  { weeks: "Weeks 28–31", text: "Third trimester begins. Learn to track baby's movements." },
  { weeks: "Weeks 32–35", text: "Baby gains weight steadily. We review your birth plan and baby's position." },
  { weeks: "Weeks 36–40", text: "Ready for birth. Know the signs of labour and keep your hospital bag packed." },
];

const trimesters = [
  { label: "1st Trimester", range: "Weeks 1 – 13", color: "#80BF63" },
  { label: "2nd Trimester", range: "Weeks 14 – 27", color: "#F9726E" },
  { label: "3rd Trimester", range: "Weeks 28 – 40", color: "#98CC07" },
];
const markerColors = ["#00BAFF", "#00BAFF", "#00BAFF", "#F9726E", "#F9726E", "#F9726E", "#98CC07", "#98CC07", "#98CC07"];

/** Side-profile silhouette of an expectant mother; `s` from 0 to 1 grows the bump and baby. */
function Silhouette({ s, active }: { s: number; active: boolean }) {
  const bx = 52 + 22 * s; // forward-most point of the bump
  const baby = 3 + 9 * s;
  return (
    <svg viewBox="0 0 80 170" className="h-full w-full" aria-hidden="true">
      <g fill={active ? "#D5DFEB" : "#E3EAF3"} className="transition-colors duration-500">
        <circle cx="38" cy="16" r="11" />
        <path d="M27 14c-6 6-6 20-1 28 3 4 6 2 5-2-2-8-1-16 2-22Z" />
        <rect x="33" y="24" width="9" height="12" rx="4" />
        <path d={`M30 36C22 46 22 70 26 92C27 102 25 110 26 118H54C58 112 ${bx} ${106 - 4 * s} ${bx} ${90 - 2 * s}C${bx} ${72 - 4 * s} 56 ${66 - 2 * s} 50 60C54 52 52 42 46 37Z`} />
        <path d="M27 116c-2 18 0 34 3 50h9l2-34 3 34h9c3-16 3-32 0-50Z" />
      </g>
      <circle cx={40 + 12 * s} cy={88} r={baby} fill="#FF9E9B" opacity={0.25 + 0.65 * s} className={active ? "anim-heartbeat" : undefined} />
    </svg>
  );
}

export default function Timeline() {
  const [active, setActive] = useState(4);

  return (
    <section id="timeline" className="bg-white py-24 lg:py-28">
      <div className="container">
        <h2 data-split className="h2 mx-auto max-w-[520px] text-center">
          Taking Care Of You And Your Baby <span className="hl">Pregnancy Timeline</span>
        </h2>

        <div className="-mx-4 mt-12 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          <div className="mx-auto min-w-[700px] max-w-[1000px]">
            <ol data-stagger className="grid grid-cols-9">
              {months.map((m, i) => (
                <li key={m.weeks}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    aria-label={`Month ${i + 1}: ${m.weeks}`}
                    className="group flex w-full flex-col items-center"
                  >
                    <span className={`h-40 w-full transition-transform duration-500 sm:h-48 ${active === i ? "-translate-y-2" : "group-hover:-translate-y-1"}`}>
                      <Silhouette s={i / 8} active={active === i} />
                    </span>
                    {/* marker on the line */}
                    <span className="relative mt-3 flex w-full justify-center">
                      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-edge" />
                      <span
                        className={`relative grid h-[22px] w-[22px] place-items-center rounded-full border-2 bg-white text-[9px] font-bold transition-transform duration-300 ${
                          active === i ? "scale-125" : ""
                        }`}
                        style={{ borderColor: markerColors[i], color: markerColors[i] }}
                      >
                        {i + 1}
                      </span>
                    </span>
                    <span className="mt-2 h-3 w-px bg-edge" />
                    <span className="text-[11px] text-body">{(i % 3) + 1}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="mt-3 grid grid-cols-3">
              {trimesters.map((t) => (
                <div key={t.label} className="flex items-center justify-between px-3 py-2 text-[11px] font-bold text-white" style={{ backgroundColor: t.color }}>
                  <span>{t.label}</span>
                  <span className="font-medium">{t.range}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-body md:hidden" aria-hidden>← Swipe to see all 9 months →</p>

        <p aria-live="polite" className="mx-auto mt-6 max-w-xl text-center text-[14px] leading-7 text-body">
          <strong className="text-navy">Month {active + 1}</strong> · {months[active].weeks} — {months[active].text}
        </p>
      </div>
    </section>
  );
}
