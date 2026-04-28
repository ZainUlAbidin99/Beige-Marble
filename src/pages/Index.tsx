import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import MarbleTypes from "@/components/home/MarbleTypes";
import Applications from "@/components/home/Applications";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProductCarousel from "@/components/home/ProductCarousel";
import Reviews from "@/components/home/Reviews";
import BusinessMap from "@/components/home/BusinessMap";
import StatsCounter from "@/components/home/StatsCounter";
import UAEServices from "@/components/home/UAEServices";
import AboutBeigeTravertine from "@/components/home/AboutBeigeTravertine";
import FAQ from "@/components/home/FAQ";
import ContactForm from "@/components/home/ContactForm";
import Gallery from "@/components/home/Gallery";
import PricingTable from "@/components/home/PricingTable";

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutBeigeTravertine />
        <StatsCounter />
        <MarbleTypes />
        <ProductCarousel />
        <Applications />
        <WhyChooseUs />
        <UAEServices />
        <Gallery />
        <PricingTable />
        <Reviews />
        <FAQ />
        <ContactForm />
        <BusinessMap />
      </main>
      <Footer />
    </div>
  );
}