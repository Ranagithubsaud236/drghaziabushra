"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Smartphone, X } from "lucide-react";
import { mapsLink, site, whatsappLink } from "@/config/site";
import { FacebookIcon, InstagramIcon, Logo, YouTubeIcon } from "./ui/Brand";

type Policy = "privacy" | "disclaimer" | null;

const policies = {
  privacy: {
    title: "Privacy Policy",
    body: [
      `${site.doctorName}'s clinic respects your privacy. Personal and medical information you share with us, in person, by phone, by email or through WhatsApp, is used only to arrange and provide your care.`,
      "We do not sell or share your information with third parties, except where required by law or with your explicit consent (for example, when referring you to a laboratory or hospital).",
      "This website does not store the details you enter in the appointment form. Submitting the form opens WhatsApp on your device with a pre-filled message, which you choose whether to send.",
      `You may request access to, correction of, or deletion of your records at any time by writing to ${site.email}.`,
    ],
  },
  disclaimer: {
    title: "Medical Disclaimer",
    body: [
      "The information on this website is for general educational purposes only and is not a substitute for professional medical advice, diagnosis or treatment.",
      "Always seek the advice of a qualified healthcare provider with any questions about a medical condition. Never disregard professional advice or delay seeking it because of something you have read here.",
      "Individual results and experiences vary. No outcome is guaranteed for any treatment or service described on this site.",
      "In a medical emergency, call your local emergency number or go to the nearest emergency department immediately.",
    ],
  },
} as const;

const socials = [
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon, bg: "#E1306C" },
  { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon, bg: "#FF0000" },
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon, bg: "#3B5998" },
];

/** Simple clinic building illustration (drawn, no external artwork). */
function Building() {
  return (
    <svg viewBox="0 0 240 110" className="w-full" aria-hidden="true">
      <path d="M10 110V40l60-18v88Z" fill="#4E8FD6" />
      <path d="M70 110V22l80 14v74Z" fill="#E9F1FA" />
      <path d="M150 110V36l50 10v64Z" fill="#3D7CC4" />
      <rect x="86" y="30" width="40" height="7" fill="#80BF63" />
      {Array.from({ length: 6 }).flatMap((_, r) =>
        Array.from({ length: 5 }).map((_, c) => (
          <rect key={`a${r}${c}`} x={78 + c * 13} y={44 + r * 10} width="8" height="6" fill="#7FB2E8" />
        )),
      )}
      {Array.from({ length: 7 }).flatMap((_, r) =>
        Array.from({ length: 4 }).map((_, c) => (
          <rect key={`b${r}${c}`} x={16 + c * 13} y={40 + r * 10} width="8" height="6" fill="#BFD9F4" opacity=".8" />
        )),
      )}
      {Array.from({ length: 6 }).flatMap((_, r) =>
        Array.from({ length: 3 }).map((_, c) => (
          <rect key={`c${r}${c}`} x={157 + c * 13} y={50 + r * 9} width="8" height="5" fill="#BFD9F4" opacity=".8" />
        )),
      )}
    </svg>
  );
}

export default function Footer() {
  const [policy, setPolicy] = useState<Policy>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (policy && !d.open) d.showModal();
    if (!policy && d.open) d.close();
  }, [policy]);

  const boxes = [
    { Icon: Smartphone, label: "Give us a Call", value: site.phoneDisplay, href: `tel:${site.phoneHref}`, bg: "#7DCD00" },
    { Icon: Mail, label: "Send us a Message", value: site.email, href: `mailto:${site.email}`, bg: "#00BAFF" },
    { Icon: MapPin, label: "Visit our Location", value: site.address, href: mapsLink, bg: "#9160FF", external: true },
  ];

  return (
    <footer id="contact" className="bg-white pt-6">
      <div className="container">
        <div className="mx-auto max-w-[1000px]">
          {/* Coloured contact boxes */}
          <div data-stagger className="grid sm:grid-cols-3">
            {boxes.map((b) => (
              <a
                key={b.label}
                href={b.href}
                {...(b.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-w-0 items-center gap-3.5 px-6 py-5 text-white transition-[filter] duration-300 hover:brightness-110"
                style={{ backgroundColor: b.bg }}
              >
                <b.Icon className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:-rotate-12" strokeWidth={1.3} />
                <span className="min-w-0">
                  <span className="block font-serif text-[12px] italic text-white/90">{b.label}</span>
                  <span className="block truncate text-[13px] font-bold">{b.value}</span>
                </span>
              </a>
            ))}
          </div>

          {/* About · Hours */}
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col bg-mist">
              <div className="px-7 pt-9">
                <h2 className="text-[17px] font-bold text-navy">About Our Clinic</h2>
                <p className="mt-3 text-[13px] leading-6 text-body">
                  Compassionate, confidential gynaecology and obstetric care for women at every stage of life, led by {site.doctorName}.
                </p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-green mt-5 !px-5 !py-3 !text-[11px]">
                  Book Appointment »
                </a>
              </div>
              <div className="mt-auto pt-8">
                <Building />
              </div>
            </div>

            <div className="bg-white px-7 py-9">
              <h2 className="text-[17px] font-bold text-navy">Our Opening Hours</h2>
              <dl className="mt-4 divide-y divide-edge">
                {site.hours.map((h) => (
                  <div key={h.day} className="flex justify-between py-2.5 text-[12.5px]">
                    <dt className="text-body">{h.day}</dt>
                    <dd className={h.time === "Closed" ? "font-medium text-coral" : "text-navy"}>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Logo + socials */}
          <div className="flex flex-col items-center justify-between gap-5 bg-sky px-7 py-5 md:flex-row">
            <a href="#home" aria-label="Back to top">
              <Logo tone="dark" />
            </a>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3" aria-label="Social media">
              {socials.map(({ href, label, Icon, bg }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[12px] text-body transition-colors hover:text-navy">
                    <span className="grid h-7 w-7 place-items-center rounded-full text-white transition-transform duration-300 group-hover:-translate-y-0.5" style={{ backgroundColor: bg }}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="py-6 text-center text-[12px] text-body">
          © {new Date().getFullYear()} <span className="text-cyan">{site.doctorName}</span>. All rights reserved ·{" "}
          <button type="button" onClick={() => setPolicy("privacy")} className="text-green hover:underline">Privacy Policy</button> ·{" "}
          <button type="button" onClick={() => setPolicy("disclaimer")} className="text-green hover:underline">Medical Disclaimer</button>
        </p>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setPolicy(null)}
        onClick={(e) => e.target === dialogRef.current && setPolicy(null)}
        className="w-[min(92vw,640px)] rounded-[4px] p-0 text-navy shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
        aria-labelledby="policy-title"
      >
        {policy && (
          <div className="p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <h2 id="policy-title" className="text-[22px] font-bold">{policies[policy].title}</h2>
              <button type="button" onClick={() => setPolicy(null)} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div data-lenis-prevent className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto text-[14px] leading-7 text-body">
              {policies[policy].body.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        )}
      </dialog>
    </footer>
  );
}
