import { Baby, FlaskConical, HeartHandshake, HeartPulse, ScanLine, Stethoscope, type LucideIcon } from "lucide-react";
import { site, whatsappLink } from "@/config/site";

type Bubble = { label: string; icon: LucideIcon; color: string; size: "sm" | "lg" };

/** Layout mirrors the reference: small – large – small, two rows, middle column offset. */
const columns: Bubble[][] = [
  [
    { label: "Testing", icon: FlaskConical, color: "#00BAFF", size: "sm" },
    { label: "Baby Care", icon: Baby, color: "#7DCD00", size: "sm" },
  ],
  [
    { label: "Wellness", icon: HeartPulse, color: "#FF41C3", size: "lg" },
    { label: "Counselling", icon: HeartHandshake, color: "#9160FF", size: "lg" },
  ],
  [
    { label: "Scans", icon: ScanLine, color: "#FFAC00", size: "sm" },
    { label: "Consultation", icon: Stethoscope, color: "#FF736E", size: "sm" },
  ],
];

/** Two full periods of a wave across a 200-wide box, so sliding it by -50% loops seamlessly. */
const WAVE = "M0 22 Q25 6 50 22 T100 22 T150 22 T200 22 V100 H0 Z";

function WaveLayer({ color, opacity, speed, reverse, lift }: { color: string; opacity: number; speed: string; reverse?: boolean; lift: string }) {
  return (
    <div className="absolute inset-0" style={{ transform: `translateY(${lift})` }}>
      <div
        className="anim-wave-x absolute inset-y-0 left-0 w-[200%]"
        style={{ ["--wave-speed" as string]: speed, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden className="h-full w-full">
          <path d={WAVE} fill={color} fillOpacity={opacity} />
        </svg>
      </div>
    </div>
  );
}

function WaveCircle({ b, index }: { b: Bubble; index: number }) {
  const big = b.size === "lg";
  return (
    // Outer wrapper floats gently; the circle itself lifts on hover.
    <div className="anim-float" style={{ ["--float-speed" as string]: `${4.5 + (index % 3) * 0.8}s`, animationDelay: `${-index * 0.7}s` }}>
      <div
        className={`group relative overflow-hidden rounded-full bg-white shadow-circle transition-transform duration-500 hover:-translate-y-1.5 hover:scale-[1.04] ${
          big ? "h-[112px] w-[112px] min-[420px]:h-[150px] min-[420px]:w-[150px] sm:h-[158px] sm:w-[158px]" : "h-[90px] w-[90px] min-[420px]:h-[120px] min-[420px]:w-[120px] sm:h-[128px] sm:w-[128px]"
        }`}
      >
        {/* Liquid: back + front wave layers slide sideways and rise/fall continuously */}
        <div
          className="anim-wave-y absolute inset-x-0 -bottom-[16%] h-[74%]"
          style={{ ["--bob-speed" as string]: `${3.6 + (index % 2) * 0.9}s`, animationDelay: `${-index * 0.5}s` }}
        >
          <WaveLayer color={b.color} opacity={0.4} speed="6s" reverse lift="-10%" />
          <WaveLayer color={b.color} opacity={1} speed="3.8s" lift="0%" />
        </div>
        <b.icon
          className={`hover-wiggle absolute left-1/2 ${big ? "top-[18%] h-7 w-7 min-[420px]:h-9 min-[420px]:w-9" : "top-[17%] h-5 w-5 min-[420px]:h-7 min-[420px]:w-7"}`}
          style={{ color: b.color, translate: "-50% 0" }}
          strokeWidth={1.4}
        />
        <span className={`absolute inset-x-0 text-center font-bold text-white drop-shadow-sm ${big ? "top-[64%] text-[11px] min-[420px]:text-[13px]" : "top-[66%] text-[10px] min-[420px]:text-[12px]"}`}>
          {b.label}
        </span>
      </div>
    </div>
  );
}

export default function Welcome() {
  return (
    <section id="about" className="bg-sky pb-24 pt-32 sm:pt-36 lg:pb-28">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div>
          <h2 data-split className="h2">
            Welcome to <span className="hl">Women&apos;s Health</span>
            <br /> &amp; Pregnancy Care!
          </h2>
          <p data-reveal className="p mt-6">
            {site.doctorName} is a {site.title.toLowerCase()} focused on {site.specialty.toLowerCase()}.
            Every consultation takes place in a calm, private room where you can speak openly about
            periods, fertility, pregnancy, intimacy or menopause, without judgment. You&apos;ll leave
            with clear answers and a personalised plan that fits your life, from your first check-up
            to the weeks after your baby arrives.
          </p>
          <a data-reveal href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-green mt-8">
            Appointment Now »
          </a>
        </div>

        <div data-stagger className="mx-auto flex items-center gap-2.5 min-[420px]:gap-4 sm:gap-5">
          {columns.map((col, i) => (
            <div key={i} className={`flex flex-col gap-3 min-[420px]:gap-5 ${i === 1 ? "-mt-10" : "mt-6"}`}>
              {col.map((b, j) => (
                <WaveCircle key={b.label} b={b} index={i * 2 + j} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
