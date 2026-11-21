"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { Baby, Check, Heart, HeartPulse, Milk, ScanLine, Sparkles, type LucideIcon } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { whatsappLink } from "@/config/site";

type Tab = {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  alt: string;
};

const tabs: Tab[] = [
  {
    id: "getting-pregnant",
    label: "Getting Pregnant",
    icon: Sparkles,
    color: "#00BAFF",
    title: "Pre-Conception & Fertility Support",
    text: "Planning a pregnancy starts before conception. We review your health, cycle and lifestyle so you can begin this journey with confidence.",
    points: ["Pre-conception check-up", "Cycle & ovulation advice", "Fertility evaluation", "Folic acid guidance", "Lifestyle counselling", "Partner consultation"],
    image: "/images/tab-getting-pregnant.jpg",
    alt: "Doctor performing an ultrasound for a patient",
  },
  {
    id: "pregnancy",
    label: "Pregnancy",
    icon: Heart,
    color: "#FF41C3",
    title: "Attentive Care at Every Trimester",
    text: "Regular antenatal visits help you and your baby stay well. Each appointment is a chance to ask questions and plan ahead together.",
    points: ["Routine antenatal visits", "Blood pressure checks", "Glucose screening", "Nutrition guidance", "Mental health support", "Birth planning"],
    image: "/images/tab-pregnancy.jpg",
    alt: "Expectant mother holding her baby bump",
  },
  {
    id: "first-scan",
    label: "Your First Scan",
    icon: ScanLine,
    color: "#FF736E",
    title: "Seeing Your Baby for the First Time",
    text: "Your first ultrasound confirms the pregnancy, checks the heartbeat and helps date your pregnancy accurately.",
    points: ["Dating & viability scan", "Heartbeat confirmation", "Nuchal screening", "Results explained clearly", "Printed scan images", "Follow-up planning"],
    image: "/images/tab-first-scan.jpg",
    alt: "Ultrasound screen showing a baby during a scan",
  },
  {
    id: "baby-birth",
    label: "Baby Birth",
    icon: HeartPulse,
    color: "#7DCD00",
    title: "Preparing for a Safe, Calm Delivery",
    text: "Understand your birth options and prepare physically and emotionally for the big day, with close support throughout.",
    points: ["Delivery options explained", "Pain relief choices", "Signs of labour", "Hospital coordination", "Birth plan review", "Post-delivery check-up"],
    image: "/images/tab-baby-birth.jpg",
    alt: "Newborn baby sleeping on mother's shoulder",
  },
  {
    id: "baby-care",
    label: "Baby Care",
    icon: Baby,
    color: "#FFAC00",
    title: "Gentle Care After Your Baby Arrives",
    text: "Postnatal care focuses on your recovery, your mood and settling in with your newborn.",
    points: ["Postnatal check-ups", "Pelvic floor guidance", "Postpartum mood support", "Contraception after birth", "Wound care", "Newborn care tips"],
    image: "/images/tab-baby-care.jpg",
    alt: "Newborn baby sleeping peacefully in soft blankets",
  },
  {
    id: "feeding-baby",
    label: "Feeding Baby",
    icon: Milk,
    color: "#9160FF",
    title: "Feeding Support for Mother & Baby",
    text: "Whether you breastfeed, bottle-feed or combine both, get practical, pressure-free advice for your family.",
    points: ["Breastfeeding support", "Latch & positioning", "Breast discomfort care", "Nutrition while feeding", "Expressing milk", "Weaning guidance"],
    image: "/images/tab-feeding.jpg",
    alt: "Mother cuddling her sleeping newborn",
  },
];

export default function CareTabs() {
  const [active, setActive] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const tab = tabs[active];

  // Soft cross-fade of the panel content whenever the tab changes.
  useGSAP(
    () => {
      gsap.fromTo("[data-panel-text] > *", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" });
      gsap.fromTo("[data-panel-img]", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "expo.out", clearProps: "transform" });
    },
    { scope: panel, dependencies: [active] },
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(next);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  };

  return (
    <section id="care" className="relative bg-white pt-24 lg:pt-28">
      <div className="container relative z-10">
        <h2 data-split className="h2 mx-auto max-w-[620px] text-center">
          We Are Helping Women At <span className="hl">Every Stage Of Motherhood</span>
        </h2>

        <div data-reveal className="mx-auto mt-12 max-w-[1000px]">
          <div role="tablist" aria-label="Stages of care" className="grid grid-cols-3 border-l border-t border-edge sm:grid-cols-6">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls="care-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKey}
                className={`group relative flex flex-col items-center gap-2.5 border-b border-r border-edge bg-white px-2 py-5 text-[12px] transition-all duration-300 ${
                  active === i ? "z-10 -translate-y-1 text-navy shadow-tab" : "text-body hover:text-navy"
                }`}
              >
                <t.icon className={`h-9 w-9 ${active === i ? "anim-float" : ""}`} style={{ color: t.color, ["--float-speed" as string]: "2.6s" }} strokeWidth={1.3} />
                {t.label}
              </button>
            ))}
          </div>

          <div
            ref={panel}
            id="care-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            className="relative z-10 grid items-center gap-10 bg-white p-8 shadow-card sm:p-10 md:grid-cols-[1.25fr_1fr]"
          >
            <div data-panel-text key={tab.id + "-text"}>
              <h3 className="text-[22px] font-bold text-navy">{tab.title}</h3>
              <p className="p mt-3 !text-[14px]">{tab.text}</p>
              <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {tab.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-[13px] text-body">
                    <Check className="h-3.5 w-3.5 shrink-0 text-navy" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
              <a href={whatsappLink(`Hello Dr. Ghazia Bushra's clinic, I would like to book an appointment for ${tab.label} care.`)} target="_blank" rel="noopener noreferrer" className="btn-green mt-7">
                Appointment Now »
              </a>
            </div>

            <div data-panel-img key={tab.id + "-img"} className="relative mx-auto aspect-square w-full max-w-[330px]">
              <span aria-hidden className="absolute -left-2 top-2 h-16 w-16 rounded-full bg-cyan" />
              <span aria-hidden className="absolute -right-3 top-8 h-24 w-20 rounded-[50%] bg-coral/80" />
              <span aria-hidden className="absolute -left-1 bottom-3 h-16 w-20 rounded-[50%] bg-pink/80" />
              <div className="absolute inset-3 overflow-hidden rounded-full border-[6px] border-white bg-purple shadow-card">
                <Image src={tab.image} alt={tab.alt} fill sizes="320px" className="object-cover mix-blend-screen grayscale" />
              </div>
              <span className="absolute -bottom-1 -right-1 grid h-[100px] w-[100px] place-items-center rounded-full border-[5px] border-white bg-lime-badge px-3 text-center text-[13px] font-bold leading-tight text-white">
                {tab.label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
