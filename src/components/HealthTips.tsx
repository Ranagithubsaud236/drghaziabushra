"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, CrossIcon, UserRound, X } from "lucide-react";
import { site, whatsappLink } from "@/config/site";

const tips = [
  {
    title: "Preparing For Your First Gynaecology Visit",
    tag: "Women's Health",
    excerpt: "What to expect, what to bring, and the questions worth asking at your first appointment.",
    image: "/images/service-checkup.jpg",
    tint: "#9160FF",
    body: [
      "A first gynaecology visit is usually a conversation before anything else. You'll be asked about your periods, any symptoms, your sexual and reproductive history and any medicines you take.",
      "It helps to note the date of your last period, any cycle changes, and the questions you want answered. Write them down so nothing is forgotten.",
      "An examination only happens with your consent, and you can ask for a pause or a chaperone at any point. You are always in control of what happens.",
    ],
  },
  {
    title: "Understanding Your First Pregnancy Scan",
    tag: "Pregnancy",
    excerpt: "Why the early dating scan matters and what the results can tell you about your pregnancy.",
    image: "/images/tab-first-scan.jpg",
    tint: "#00BAFF",
    body: [
      "The first scan is usually done between weeks 8 and 14. It confirms the pregnancy, checks the heartbeat and estimates how many weeks along you are.",
      "Dating the pregnancy accurately helps plan later screening tests and your due date.",
      "If anything needs a closer look, it will be explained clearly and a follow-up arranged. Please ask about anything that is unclear.",
    ],
  },
  {
    title: "Feeding Your Newborn: Gentle First Steps",
    tag: "After Birth",
    excerpt: "Practical, pressure-free tips for the first weeks of breastfeeding or bottle-feeding.",
    image: "/images/tab-feeding.jpg",
    tint: "#FFAC00",
    body: [
      "Newborns feed often, usually every two to three hours, including at night. Frequent feeding is normal and helps establish your milk supply if you breastfeed.",
      "A comfortable latch should not be painful after the first few seconds. If it hurts, gently break the latch and try again.",
      "Whether you breastfeed, bottle-feed or combine both, support is available. Fed and cared for is what matters most.",
    ],
  },
];

export default function HealthTips() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const tip = open !== null ? tips[open] : null;

  return (
    <section id="tips" className="bg-white py-24 lg:py-28">
      <div className="container">
        <h2 data-split className="h2 mx-auto max-w-[480px] text-center">
          Health Tips <br /> From <span className="hl">Your Doctor</span>
        </h2>

        <div data-stagger className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-3">
          {tips.map((t, i) => (
            <article key={t.title} className="shine group flex flex-col border border-edge bg-white transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-card">
              <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: t.tint }}>
                <Image
                  src={t.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 330px, 100vw"
                  className="object-cover mix-blend-screen grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[15px] font-bold leading-snug text-navy">{t.title}</h3>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-body">
                  <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" /> {t.tag}</span>
                  <span className="inline-flex items-center gap-1"><UserRound className="h-3 w-3" /> {site.doctorName}</span>
                </p>
                <p className="mt-3 flex-1 text-[13px] leading-6 text-body">{t.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-edge pt-4">
                  <button type="button" onClick={() => setOpen(i)} className="text-[11px] font-bold uppercase tracking-[0.06em] text-navy transition-colors hover:text-green">
                    Read More »
                  </button>
                  <CrossIcon className="h-4 w-4 text-green" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href={whatsappLink("Hello, I have a health question for Dr. Ghazia Bushra.")} target="_blank" rel="noopener noreferrer" className="btn-green">
            Ask A Question »
          </a>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        aria-labelledby="tip-title"
        className="w-[min(92vw,640px)] rounded-[4px] p-0 text-navy shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
      >
        {tip && (
          <div className="p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <h3 id="tip-title" className="text-[22px] font-bold leading-snug">{tip.title}</h3>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div data-lenis-prevent className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto text-[14px] leading-7 text-body">
              {tip.body.map((p) => <p key={p}>{p}</p>)}
              <p className="text-[12px] italic">General information only, not a substitute for a personal consultation.</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
