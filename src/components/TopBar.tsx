import { MapPin, Video } from "lucide-react";
import { site } from "@/config/site";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./ui/Brand";

const socials = [
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon, hover: "hover:bg-[#E1306C]" },
  { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon, hover: "hover:bg-[#FF0000]" },
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon, hover: "hover:bg-[#3B5998]" },
];

/** Thin bar above the header: locations on the left, social channels on the right. */
export default function TopBar() {
  return (
    <div className="relative z-50 h-10 bg-navy text-white">
      <div className="container flex h-full items-center justify-between gap-4 text-[12px]">
        <p className="flex min-w-0 items-center gap-5 text-white/80">
          <a href="#locations" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <MapPin className="h-3.5 w-3.5 text-green" />
            <span className="truncate">
              Sahiwal <span className="hidden sm:inline">· Islamabad (Doctors Hospital, Bahria Enclave)</span>
            </span>
          </a>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Video className="h-3.5 w-3.5 text-green" /> Online consultations available
          </span>
        </p>
        <ul className="flex shrink-0 items-center gap-1.5" aria-label="Social media">
          {socials.map(({ href, label, Icon, hover }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.doctorName} on ${label}`}
                className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2 text-white/85 transition-colors hover:text-white ${hover}`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
