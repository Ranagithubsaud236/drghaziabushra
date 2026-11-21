"use client";

import { useRef } from "react";
import { whatsappLink } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { WhatsAppIcon } from "./ui/Brand";

/** Floating WhatsApp button; pops in after the hero. */
export default function FloatingWhatsApp() {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { autoAlpha: 0, scale: 0.6 });
    let shown = false;
    const onScroll = () => {
      const show = window.scrollY > window.innerHeight * 0.6;
      if (show === shown) return;
      shown = show;
      gsap.to(el, { autoAlpha: show ? 1 : 0, scale: show ? 1 : 0.6, duration: 0.5, ease: "back.out(1.7)" });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });

  return (
    <a
      ref={ref}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book an appointment on WhatsApp"
      className="invisible fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] transition-transform duration-300 hover:scale-110"
    >
      <span className="absolute inset-0 animate-ripple rounded-full bg-[#25D366]/50" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
