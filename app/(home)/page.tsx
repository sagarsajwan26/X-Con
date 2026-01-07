import Contact from "@/components/cards/contact";
import FeaturesCards from "@/components/cards/FeaturesCards";
import Feedbacks from "@/components/cards/feedbacks";
import ProductPreview from "@/components/cards/ProductPreview";
import FAQSection from "@/components/faq";
import Features from "@/components/features";
import Grids from "@/components/grids";
import Header from "@/components/header";
import { Hero } from "@/components/hero";
import MapSection from "@/components/mapSection";
import Pricing from "@/components/pricing";

export default function Home() {
  return (
    <div className="min-h-screen text-white">
      <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-32">
        <Hero />
        <Features />
        <FeaturesCards />
        <ProductPreview />
        
        <section className="space-y-16">
          <Header
            badge="Summits"
            title="High-Impact Cybersecurity Gatherings"
            subtitle="Experience the most influential security conferences designed for knowledge exchange and professional growth."
          />
          <Grids />
        </section>
        
        <section className="space-y-16">
          <Header
            badge="Presence"
            title="Globally Connected Elite Community"
            subtitle="Our summits host participants from over 120 countries, fostering a truly international security ecosystem."
          />
          <MapSection />
        </section>
        
        <section className="space-y-16">
          <Header
            badge="Registration"
            title="Flexible Access for Every Professional"
            subtitle="Select the tier that fits your professional goals, from individual training to corporate executive passes."
          />
          <Pricing />
        </section>
        
        <section className="space-y-16">
          <Header
            badge="Peer Reviews"
            title="Elite Feedback from Industry Leaders"
            subtitle="Hear from security directors and researchers who have transformed their strategies at Xcon India."
          />
          <Feedbacks />
        </section>
        
        <FAQSection />
        <Contact />
      </div>
    </div>
  );
}
