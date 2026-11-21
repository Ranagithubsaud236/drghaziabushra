"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { navLinks, site, whatsappLink } from "@/config/site";
import { gsap, getLenis, useGSAP } from "@/lib/gsap";
import { Logo, WhatsAppIcon } from "./ui/Brand";

function RoundIcons() {
  return (
    <div className="flex items-center gap-2">
      <a
        href={`tel:${site.phoneHref}`}
        aria-label={`Call ${site.phoneDisplay}`}
        className="grid h-8 w-8 place-items-center rounded-full bg-green text-white transition-transform duration-300 hover:scale-110"
      >
        <Phone className="h-3.5 w-3.5" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-8 w-8 place-items-center rounded-full bg-cyan text-white transition-transform duration-300 hover:scale-110"
      >
        <WhatsAppIcon className="h-4 w-4" />
      </a>
    </div>
  );
}

function Links() {
  return (
    <ul className="flex items-center gap-7">
      {navLinks.map((l, i) => (
        <li key={l.href}>
          <a
            href={l.href}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-navy transition-colors hover:text-green"
          >
            {l.label}
            {i === 0 && <ChevronDown className="h-3 w-3" />}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const sticky = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Compact white bar slides in once the hero is scrolled past.
  useGSAP(() => {
    const el = sticky.current;
    if (!el) return;
    gsap.set(el, { yPercent: -100 });
    let shown = false;
    const onScroll = () => {
      const show = window.scrollY > 520;
      if (show === shown) return;
      shown = show;
      gsap.to(el, { yPercent: show ? 0 : -100, duration: 0.5, ease: "power3.out" });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });

  useGSAP(() => {
    if (menu.current) gsap.set(menu.current, { autoAlpha: 0, yPercent: -4 });
  });

  useEffect(() => {
    const el = menu.current;
    if (el) {
      gsap.to(el, { autoAlpha: open ? 1 : 0, yPercent: open ? 0 : -4, duration: 0.4, ease: "power3.out" });
      if (open)
        gsap.fromTo(el.querySelectorAll("li"), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.5, delay: 0.1 });
    }
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const burger = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="grid h-11 w-11 place-items-center rounded-full bg-green text-white lg:hidden"
    >
      {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  );

  return (
    <>
      {/* Top header, sitting on the hero */}
      <header className="absolute inset-x-0 top-10 z-40">
        <div className="container relative flex h-[90px] items-center justify-end">
          {/* Green triangle logo tab */}
          <a
            href="#home"
            aria-label={`${site.doctorName}, home`}
            className="absolute left-0 top-0 flex h-[132px] w-[250px] items-start justify-center bg-green pt-3.5 min-[420px]:h-[150px] min-[420px]:w-[300px] min-[420px]:pt-4 [clip-path:polygon(0_0,100%_0,50%_100%)] sm:left-[-74px] sm:h-[190px] sm:w-[400px] sm:pt-6"
          >
            <Logo />
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <Links />
            <RoundIcons />
          </nav>
          <div className="lg:hidden">{burger}</div>
        </div>
      </header>

      {/* Sticky compact header */}
      <div ref={sticky} className="fixed inset-x-0 top-0 z-50 border-b border-edge bg-white/95 shadow-card backdrop-blur">
        <div className="container flex h-[70px] items-center justify-between">
          <a href="#home" aria-label={`${site.doctorName}, home`}>
            <Logo tone="dark" />
          </a>
          <nav aria-label="Primary, compact" className="hidden items-center gap-8 lg:flex">
            <Links />
            <RoundIcons />
          </nav>
          {burger}
        </div>
      </div>

      {/* Mobile menu */}
      <div
        ref={menu}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className="invisible fixed inset-0 z-[60] flex flex-col bg-white px-6 pb-8 pt-6 lg:hidden"
      >
        <div className="flex items-center justify-between">
          <Logo tone="dark" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full bg-green text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="mt-10 divide-y divide-edge border-y border-edge">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="block py-4 text-lg font-medium text-navy transition-colors hover:text-green"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-4">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn-green flex-1">
            Appointment Now »
          </a>
          <RoundIcons />
        </div>
      </div>
    </>
  );
}
