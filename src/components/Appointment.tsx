"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { services, SELECT_SERVICE_EVENT } from "@/config/services";
import { site, whatsappLink } from "@/config/site";

export default function Appointment() {
  const [service, setService] = useState("");
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string>();

  // Pre-select a service when one is chosen in the Services section.
  useEffect(() => {
    const onSelect = (e: Event) => setService((e as CustomEvent<string>).detail);
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setMinDate(d.toISOString().slice(0, 10));
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const date = String(data.get("date") || "");
    const pretty = date ? new Date(`${date}T00:00`).toLocaleDateString([], { dateStyle: "medium" }) : "Flexible";
    const note = String(data.get("note") || "").trim();
    const message = [
      `Hello ${site.doctorName}'s clinic, I would like to book an appointment.`,
      ``,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service") || "General consultation"}`,
      `Preferred date: ${pretty}`,
      ...(note ? [`Message: ${note}`] : []),
    ].join("\n");
    const url = whatsappLink(message);
    // Open WhatsApp in a new tab; if a popup blocker stops it, go there directly.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setSent(true);
  };

  return (
    <section id="appointment" className="relative overflow-hidden bg-sky">
      <div className="container relative grid items-center gap-16 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="min-w-0">
          <h2 data-split className="h2">
            Have A Question?
            <br /> Chat With <span className="hl">Your Doctor</span>
          </h2>
          <p data-reveal className="p mt-4 max-w-md">
            Send your details and your request opens in WhatsApp, ready to send. We&apos;ll confirm your
            appointment as soon as possible.
          </p>

          <form data-reveal="left" onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
            <label>
              <span className="sr-only">Your name</span>
              <input name="name" required autoComplete="name" placeholder="Your Name" className="input" />
            </label>
            <label>
              <span className="sr-only">Your phone</span>
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                pattern="[0-9+()\-\s]{7,}"
                title="Please enter a valid phone number"
                placeholder="Your Phone"
                className="input"
              />
            </label>
            <label>
              <span className="sr-only">Type of service</span>
              <select
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={`input cursor-pointer ${service ? "" : "text-body/70"}`}
              >
                <option value="">Type of Service</option>
                {services.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Preferred date</span>
              <input name="date" type="date" min={minDate} className="input text-body" />
            </label>
            <label className="sm:col-span-2">
              <span className="sr-only">Message</span>
              <textarea name="note" rows={4} placeholder="Your Message (optional)" className="input resize-none" />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className="btn-green">
                Make Appointment »
              </button>
            </div>
          </form>

          {sent && (
            <p role="status" className="mt-5 flex items-center gap-2 text-sm font-medium text-navy">
              <CheckCircle2 className="h-5 w-5 text-green" />
              WhatsApp opened with your request. Just press send.
            </p>
          )}
        </div>

        {/* Doctor portrait */}
        <figure data-img="right" className="mx-auto w-full max-w-[460px]">
          {/* Full HD photo, shown as-is: no crop, border or frame */}
          <Image
            src="/images/dr-ghazia-bushra-portrait.jpg"
            alt={`${site.doctorName}, ${site.title}`}
            width={960}
            height={960}
            sizes="(min-width: 1024px) 460px, 92vw"
            quality={95}
            className="h-auto w-full"
          />
          <figcaption className="mt-4 text-center">
            <span className="block text-[17px] font-bold text-navy">{site.doctorName}</span>
            <span className="block text-[13px] text-green">Gynaecologist &amp; Obstetrician</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
