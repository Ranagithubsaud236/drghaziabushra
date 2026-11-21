import Image from "next/image";
import { CalendarCheck } from "lucide-react";
import { site, whatsappLink } from "@/config/site";

export default function Hero() {
  return (
    <section id="home" className="relative z-10">
      {/* Background photo */}
      <div data-hero-img className="absolute inset-0 h-[560px] overflow-hidden sm:h-[720px]">
        <Image
          src="/images/hero-window-wide.jpg"
          alt="Smiling expectant mother holding her baby bump beside a bright window"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[75%_center]"
        />
        <div className="absolute inset-0 bg-white/70 md:hidden" />
      </div>

      <div className="container relative h-[560px] sm:h-[720px]">
        {/* Large translucent white triangle — dips below the hero, as in the reference */}
        <div
          aria-hidden
          data-hero
          className="pointer-events-none absolute left-[-387px] top-0 hidden h-[790px] w-[1000px] bg-white/[0.93] [clip-path:polygon(0_0,100%_0,49.6%_100%)] md:block"
        />

        <div className="relative flex h-full flex-col justify-center pt-24 sm:pt-28">
          <h1 data-hero-title className="max-w-[460px] text-[34px] font-bold leading-[1.28] text-navy sm:text-[46px]">
            Caring For Every <span className="text-green">Woman</span> With Love
          </h1>
          <p data-hero className="mt-4 max-w-[400px] text-[15px] leading-7 text-body">
            {site.title} — private, judgment-free care for your sexual and reproductive health.
          </p>

          <a
            data-hero
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex w-fit items-center gap-5"
          >
            <span className="relative grid h-[62px] w-[62px] place-items-center">
              <span className="absolute inset-0 animate-ripple rounded-full border-2 border-coral/50" />
              <span className="absolute inset-0 animate-ripple rounded-full border-2 border-coral/40 [animation-delay:0.7s]" />
              <span className="absolute inset-[-10px] rounded-full border border-coral/25" />
              <span className="relative grid h-[44px] w-[44px] place-items-center rounded-full bg-coral text-white shadow-[0_8px_20px_-6px_rgba(255,115,110,0.8)] transition-transform duration-300 group-hover:scale-110">
                <CalendarCheck className="h-[18px] w-[18px]" />
              </span>
            </span>
            <span>
              <span className="block text-[15px] font-bold text-navy transition-colors group-hover:text-coral">Book Appointment</span>
              <span className="block text-[12px] text-body">via WhatsApp · {site.phoneDisplay}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
