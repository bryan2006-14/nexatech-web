import { Benefits } from "@/components/sections/Benefits";
import { Contact } from "@/components/sections/Contact";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Navbar } from "@/components/layout/Navbar";
import { Process } from "@/components/sections/Process";
import { Screenshots } from "@/components/sections/Screenshots";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { StockFlow } from "@/components/sections/StockFlow";
import { Testimonials } from "@/components/sections/Testimonials";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <StockFlow />
        <Screenshots />
        <Stats />
        <Industries />
        <Benefits />
        <Testimonials />
        <Process />
        <FAQ />
        <Contact />
        <CTA />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}