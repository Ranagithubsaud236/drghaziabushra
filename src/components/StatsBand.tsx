import { ClipboardList, HeartHandshake, ShieldCheck, Stethoscope } from "lucide-react";
import { services } from "@/config/services";

/** "Why choose us" in the purple band. Every figure here is a fact about the clinic, not a claim. */
const items = [
  { icon: ShieldCheck, value: "100%", label: "Private & Confidential Care" },
  { icon: ClipboardList, value: "1 : 1", label: "Personalised Treatment Plans" },
  { icon: HeartHandshake, value: "Unhurried", label: "Compassionate Consultations" },
  { icon: Stethoscope, value: `${services.length}`, label: "Women's Healthcare Services" },
];

export default function StatsBand() {
  return (
    <section aria-label="Why choose us" className="relative -mt-14 bg-purple pb-12 pt-24 text-white">
      <ul data-stagger className="container grid grid-cols-2 gap-y-8 lg:grid-cols-4">
        {items.map((it) => (
          <li key={it.label} className="group flex cursor-default items-center justify-center gap-3.5">
            <it.icon className="hover-wiggle h-10 w-10 shrink-0 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.2} />
            <span>
              <span className="block text-[22px] font-bold leading-none">{it.value}</span>
              <span className="mt-1.5 block text-[12px] text-white/85">{it.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
