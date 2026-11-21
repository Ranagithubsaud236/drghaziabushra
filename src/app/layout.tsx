import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

const sans = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const description = `${site.doctorName}, ${site.title} specialising in ${site.specialty}. Private, compassionate and judgment-free care for every stage of a woman's life. Book a confidential appointment.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.doctorName} | Gynaecologist & Obstetrician`,
    template: `%s | ${site.doctorName}`,
  },
  description,
  keywords: [
    "gynaecologist",
    "obstetrician",
    "female gynaecologist",
    "women's health",
    "sexual health",
    "reproductive wellness",
    "pregnancy care",
    "fertility",
    "family planning",
    site.doctorName,
  ],
  authors: [{ name: site.doctorName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.doctorName} | Gynaecologist & Obstetrician`,
    description,
    siteName: site.doctorName,
    images: [{ url: "/images/hero-window-wide.jpg", width: 2400, height: 1350 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.doctorName} | Gynaecologist & Obstetrician`,
    description,
    images: ["/images/hero-window-wide.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#80BF63",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: site.doctorName,
  medicalSpecialty: ["Gynecologic", "Obstetric"],
  description,
  telephone: site.phoneHref,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address },
  url: site.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Mark JS as available before first paint so animated elements can start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
