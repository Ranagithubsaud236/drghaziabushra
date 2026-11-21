/**
 * Central place for every clinic detail shown on the page.
 * Edit the values below and the whole site updates automatically.
 */
export const site = {
  doctorName: "Dr. Ghazia Bushra",
  title: "Consultant Gynaecologist & Obstetrician",
  specialty: "Women's Sexual Health & Reproductive Wellness",
  url: "https://www.drghaziabushra.com", // TODO: replace with the real domain

  /** Shown on the page (formatted for humans). */
  phoneDisplay: "0328 2138111",
  /** Used for tel: links (digits, with country code). */
  phoneHref: "+923282138111",
  /**
   * WhatsApp number in international format WITHOUT "+", spaces or dashes.
   * Example for Pakistan: 923001234567
   */
  whatsappNumber: "923282138111",
  whatsappMessage: "Hello Dr. Ghazia Bushra's clinic, I would like to book an appointment.",

  email: "appointments@drghaziabushra.com",
  address: "Sahiwal & Islamabad (Doctors Hospital, Bahria Enclave)",
  mapQuery: "Sahiwal, Punjab, Pakistan", // used for the footer map and "Get directions"

  /** Practice locations, shown in the "Our Locations" map section. */
  locations: [
    {
      city: "Sahiwal",
      name: "Clinic Practice, Sahiwal",
      detail: "Regular clinic consultations", // TODO: add the exact clinic address
      mapQuery: "Sahiwal, Punjab, Pakistan",
    },
    {
      city: "Islamabad",
      name: "Doctors Hospital, Bahria Enclave",
      detail: "Visiting consultations",
      mapQuery: "Doctors Hospital Bahria Enclave Islamabad",
    },
  ],

  /** One row per day, shown in the footer. */
  hours: [
    { day: "Monday", time: "10:00 am – 06:00 pm" },
    { day: "Tuesday", time: "10:00 am – 06:00 pm" },
    { day: "Wednesday", time: "10:00 am – 06:00 pm" },
    { day: "Thursday", time: "10:00 am – 06:00 pm" },
    { day: "Friday", time: "10:00 am – 06:00 pm" },
    { day: "Saturday", time: "10:00 am – 02:00 pm" },
    { day: "Sunday", time: "Closed" },
  ],

  /**
   * Social profiles. TODO: replace these with the exact profile URLs, e.g.
   * "https://www.instagram.com/<handle>/". Until then they open a search for the doctor's name.
   */
  socials: {
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/results?search_query=Dr+Ghazia+Bushra",
    facebook: "https://www.facebook.com/search/top?q=Dr%20Ghazia%20Bushra",
  },

  /**
   * Testimonials: the reviews in components/Testimonials.tsx are SAMPLES.
   * They show (with a "Sample" badge) only in development. Replace them with
   * genuine, consented patient reviews, then set this to true to publish them.
   */
  showTestimonialsInProduction: false,
} as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Care", href: "#care" },
  { label: "Timeline", href: "#timeline" },
  { label: "Tips", href: "#tips" },
  { label: "Contact", href: "#contact" },
] as const;
