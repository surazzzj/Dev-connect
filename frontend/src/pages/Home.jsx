import LandingNavbar from "../components/LandingNavbar";
import Hero from "../components/Hero";
import TrustedSection from "../components/TrustedSection";
import Features from "../components/features/Features";
import Showcase from "../components/Showcase/Showcase";
import Testimonials from "../components/Testimonials/Testimonials";
import Pricing from "../components/Pricing/Pricing";
import FAQ from "../components/FAQ/FAQ";
import CTA from "../components/CTA/CTA";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <LandingNavbar />
      <Hero />
      <TrustedSection />
      <section id="features">
        <Features />
      </section>
      <section id="showcase">
        <Showcase />
      </section>
      <section id="community">
        <Testimonials />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      <CTA />
      <Footer />
    </div>
  );
}
