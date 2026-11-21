"use client";

import { useState } from "react";
import { ArrowUpRight, Building2, MapPin, Video } from "lucide-react";
import { site, whatsappLink } from "@/config/site";

const colors = ["#80BF63", "#00BAFF"];

/** Practice locations with a switchable map. */
export default function Locations() {
  const [active, setActive] = useState(0);
  const loc = site.locations[active];

  return (
    <section id="locations" className="bg-sky py-24 lg:py-28">
      <div className="container">
        <h2 data-split className="h2 mx-auto max-w-[520px] text-center">
          Find Us In <span className="hl">Sahiwal &amp; Islamabad</span>
        </h2>

        <div className="mx-auto mt-12 grid max-w-[1000px] gap-6 lg:grid-cols-[1fr_1.6fr]">
          <div data-stagger className="flex flex-col gap-4">
            {site.locations.map((l, i) => (
              <button
                key={l.city}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex items-start gap-4 border bg-white p-5 text-left transition-all duration-300 ${
                  active === i ? "border-transparent shadow-card" : "border-edge hover:shadow-card"
                }`}
                style={active === i ? { boxShadow: `inset 4px 0 0 ${colors[i]}` } : undefined}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white" style={{ backgroundColor: colors[i] }}>
                  {i === 0 ? <MapPin className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
                </span>
                <span>
                  <span className="block text-[12px] font-bold uppercase tracking-wide" style={{ color: colors[i] }}>
                    {l.city}
                  </span>
                  <span className="mt-0.5 block text-[16px] font-bold text-navy">{l.name}</span>
                  <span className="mt-1 block text-[13px] text-body">{l.detail}</span>
                </span>
              </button>
            ))}

            <div className="flex items-start gap-4 border border-edge bg-white p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-purple text-white">
                <Video className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[12px] font-bold uppercase tracking-wide text-purple">Online</span>
                <span className="mt-0.5 block text-[16px] font-bold text-navy">Online Consultations</span>
                <a
                  href={whatsappLink("Hello, I would like to book an online consultation with Dr. Ghazia Bushra.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-green hover:underline"
                >
                  Book via WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </span>
            </div>
          </div>

          <div data-reveal="right" className="relative min-h-[380px] overflow-hidden border border-edge bg-mint">
            <iframe
              key={loc.mapQuery}
              title={`Map: ${loc.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green absolute bottom-4 right-4 shadow-card"
            >
              Get Directions »
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
