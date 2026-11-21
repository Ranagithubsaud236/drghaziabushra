export interface Service {
  title: string;
  text: string;
  image: string;
  alt: string;
}

/** First 4 are shown by default; the rest appear after "View All Services". */
export const services: Service[] = [
  {
    title: "Family Planning",
    text: "Personalised guidance on contraception and planning your family on your own timeline.",
    image: "/images/service-family-planning.jpg",
    alt: "Mother relaxing on a sofa with her two young children",
  },
  {
    title: "Gynaecology",
    text: "Routine check-ups, period concerns, PCOS, infections and menopause care.",
    image: "/images/service-gynecology.jpg",
    alt: "Female doctor talking with a patient in a consultation room",
  },
  {
    title: "Prenatal Ultrasound",
    text: "Gentle scans to follow your baby's growth and wellbeing at every stage.",
    image: "/images/service-ultrasound.jpg",
    alt: "Doctor performing an ultrasound on a pregnant woman",
  },
  {
    title: "Fertility Guidance",
    text: "Evaluation and step-by-step support for couples hoping to conceive.",
    image: "/images/service-fertility.jpg",
    alt: "Pregnant woman forming a heart shape with her hands over her belly",
  },
  {
    title: "Sexual Health",
    text: "Confidential, judgment-free consultations on intimacy, pain and sexual wellbeing.",
    image: "/images/service-sexual-health.jpg",
    alt: "Doctor reviewing notes with a patient during a private consultation",
  },
  {
    title: "Pregnancy Care",
    text: "Complete antenatal follow-up from your first positive test to delivery.",
    image: "/images/service-pregnancy-care.jpg",
    alt: "Pregnant woman resting her hands on her belly",
  },
  {
    title: "Antenatal Classes",
    text: "Prepare for birth, breastfeeding and the first weeks with your newborn.",
    image: "/images/service-prenatal.jpg",
    alt: "Two expectant mothers with their hands on their bellies",
  },
  {
    title: "Well-Woman Check-up",
    text: "Preventive screening including Pap smear, breast examination and HPV testing.",
    image: "/images/service-checkup.jpg",
    alt: "Doctor guiding a patient through an ultrasound examination",
  },
];

export const SELECT_SERVICE_EVENT = "select-service";
