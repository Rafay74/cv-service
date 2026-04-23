import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Contact } from "@/components/sections/Contact";
import { FAQs } from "@/components/sections/Faq";
import { Pricing } from "@/components/sections/Pricing";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <WhyChooseUs />
        <Services />
        <Process />
        <Reviews />
        <Pricing />
        <FAQs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
