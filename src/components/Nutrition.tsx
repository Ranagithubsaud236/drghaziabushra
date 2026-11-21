import Image from "next/image";
import { whatsappLink } from "@/config/site";
import { Apple, Ban, Carrot, CircleCheck, CircleX, Cigarette, Coffee, CupSoda, Egg, Fish, Milk, Wheat, Wine, Hamburger, type LucideIcon } from "lucide-react";

const good = ["Leafy Green Vegetables", "Beans & Lentils", "Dairy & Eggs", "Whole Grains", "Fresh Fruits"];
const avoid = ["Excess Caffeine", "Alcohol", "Smoking", "Raw or Undercooked Meat", "High-Mercury Fish"];

/** Icons placed around the circle: left half "the good", right half "the bad". */
const goodIcons: LucideIcon[] = [Apple, Fish, Carrot, Milk, Wheat, Egg];
const badIcons: LucideIcon[] = [Coffee, Wine, Cigarette, CupSoda, Hamburger, Ban];

function ring(icons: LucideIcon[], from: number, to: number) {
  return icons.map((Icon, i) => {
    const a = ((from + ((to - from) * i) / (icons.length - 1)) * Math.PI) / 180;
    return { Icon, x: 50 + 50 * Math.cos(a), y: 50 + 50 * Math.sin(a) };
  });
}

export default function Nutrition() {
  const left = ring(goodIcons, 222, 128); // top-left → bottom-left
  const right = ring(badIcons, -42, 52); // top-right → bottom-right

  return (
    <section id="nutrition" className="bg-sky py-24 lg:py-28">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <div data-img="left" className="relative mx-auto aspect-square w-full max-w-[400px]">
          {/* Dashed orbit rings turning in opposite directions */}
          <div aria-hidden className="anim-spin-rev absolute inset-[2%] rounded-full border-2 border-dashed border-lime-food/35" />
          <div aria-hidden className="anim-spin-slow absolute inset-[5.5%] rounded-full border border-dashed border-coral-food/40" />

          {/* Split circle with the photo */}
          <div className="absolute inset-[9%] overflow-hidden rounded-full bg-[linear-gradient(90deg,#95C83D_50%,#F8716E_50%)] shadow-circle">
            {/* Spinning dashed boundary around the (still) photo */}
            <div aria-hidden className="anim-spin-slow absolute inset-[8%] rounded-full border-[3px] border-dashed border-white/90" />
            <div className="absolute inset-[12%] overflow-hidden rounded-full border-[5px] border-white/80">
              <Image src="/images/service-pregnancy-care.jpg" alt="Expectant mother resting her hands on her belly" fill sizes="260px" className="object-cover" />
            </div>
          </div>

          {/* Food icons: fixed positions on the ring, each bobbing gently */}
          {[...left.map((p) => ({ ...p, c: "#95C83D" })), ...right.map((p) => ({ ...p, c: "#F8716E" }))].map(({ Icon, x, y, c }, i) => (
            <span
              key={i}
              className="absolute h-[13%] w-[13%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${9 + x * 0.82}%`, top: `${9 + y * 0.82}%` }}
            >
              <span
                className="anim-float group grid h-full w-full cursor-default place-items-center rounded-full border-2 border-dashed bg-white shadow-sm transition-transform duration-300 hover:scale-110"
                style={{ borderColor: c, color: c, ["--float-speed" as string]: `${3 + (i % 4) * 0.6}s`, animationDelay: `${-i * 0.4}s` }}
              >
                <Icon className="hover-wiggle h-1/2 w-1/2" strokeWidth={1.6} />
              </span>
            </span>
          ))}
          <span className="anim-float absolute left-[20%] top-[-3%] grid h-[15%] w-[15%] place-items-center rounded-full border-2 border-dashed border-lime-food bg-white text-center text-[10px] font-bold leading-tight text-lime-food">
            The
            <br />
            Good
          </span>
          <span className="anim-float absolute right-[20%] top-[-3%] grid h-[15%] w-[15%] place-items-center rounded-full border-2 border-dashed border-coral-food bg-white text-center text-[10px] font-bold leading-tight text-coral-food">
            The
            <br />
            Bad
          </span>
        </div>

        <div>
          <h2 data-split className="h2">
            What <span className="hl">You Eat And Not Eat</span>
            <br /> During Pregnancy:
          </h2>
          <p data-reveal className="p mt-5">
            A balanced diet supports your baby&apos;s development and your own energy. These are general
            guidelines; we&apos;ll tailor advice and supplements to your own health and needs.
          </p>
          <div data-stagger className="mt-7 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-bold text-lime-food">
                <span className="h-3 w-3 rounded-[2px] bg-lime-food" /> Healthy Food
              </p>
              <ul className="mt-3 space-y-2.5">
                {good.map((g) => (
                  <li key={g} className="flex items-center gap-2 text-[13px] text-body">
                    <CircleCheck className="h-3.5 w-3.5 text-lime-food" /> {g}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-2 text-[13px] font-bold text-coral-food">
                <Ban className="h-3.5 w-3.5" /> Food To Avoid
              </p>
              <ul className="mt-3 space-y-2.5">
                {avoid.map((g) => (
                  <li key={g} className="flex items-center gap-2 text-[13px] text-body">
                    <CircleX className="h-3.5 w-3.5 text-coral-food" /> {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <a data-reveal href={whatsappLink("Hello Dr. Ghazia Bushra's clinic, I would like to book a pregnancy nutrition consultation.")} target="_blank" rel="noopener noreferrer" className="btn-green mt-9">
            Book Diet Advice »
          </a>
        </div>
      </div>
    </section>
  );
}
