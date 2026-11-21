import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Services from "@/components/Services";
import Appointment from "@/components/Appointment";
import CareTabs from "@/components/CareTabs";
import StatsBand from "@/components/StatsBand";
import Timeline from "@/components/Timeline";
import Nutrition from "@/components/Nutrition";
import HealthTips from "@/components/HealthTips";
import Testimonials from "@/components/Testimonials";
import Locations from "@/components/Locations";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SmoothScroll from "@/components/motion/SmoothScroll";
import PageAnimations from "@/components/motion/PageAnimations";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <TopBar />
      <Navbar />
      <main id="main">
        <Hero />
        <Welcome />
        <Services />
        <Appointment />
        <CareTabs />
        <StatsBand />
        <Timeline />
        <Nutrition />
        <HealthTips />
        <Testimonials />
        <Locations />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <PageAnimations />
    </>
  );
}
