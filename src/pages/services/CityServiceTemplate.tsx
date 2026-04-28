import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Wrench,
  Package,
  Truck,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";
import BackButton from "@/components/ui/back-button";

const PHONE_NUMBER = "+971506124240";
const WHATSAPP_NUMBER = "971506124240";

type CityServiceTemplateProps = {
  cityName: string;
  cityShortName?: string;
  heroImage: string;
  subtitle: string;
  areas: string[];
};

const services = [
  {
    icon: Package,
    title: "Material Supply",
    description:
      "Direct supply of premium beige marble from verified quarries. We offer all varieties including Omani Beige, Burdur Beige, Armani Beige, and more.",
    features: [
      "Direct quarry sourcing",
      "Quality certification",
      "Multiple finish options",
      "Bulk discounts available",
    ],
  },
  {
    icon: Wrench,
    title: "Fabrication Services",
    description:
      "Custom cutting, polishing, and finishing services tailored to your project requirements.",
    features: [
      "CNC cutting",
      "Edge profiling",
      "Custom shapes",
      "Polished/Honed/Satin finishes",
    ],
  },
  {
    icon: Truck,
    title: "Delivery",
    description:
      "Fast and secure delivery with professional handling and packaging.",
    features: [
      "Fast delivery available",
      "Secure packaging",
      "Order coordination",
      "Professional handling",
    ],
  },
  {
    icon: CheckCircle2,
    title: "Installation",
    description:
      "Expert installation by certified professionals with years of experience in marble flooring and wall cladding.",
    features: [
      "Certified installers",
      "Quality guarantee",
      "Post-installation support",
      "Maintenance guidance",
    ],
  },
];

export default function CityServiceTemplate({
  cityName,
  cityShortName,
  heroImage,
  subtitle,
  areas,
}: CityServiceTemplateProps) {
  const displayName = cityShortName || cityName;

  const handleCall = () => {
    window.open(`tel:${PHONE_NUMBER}`, "_self");
  };

  const handleWhatsApp = () => {
    const message = `I want a quote for beige marble services in ${cityName}. Please share pricing and availability.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
          <img
            src={heroImage}
            alt={`${cityName} beige marble services`}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/70" />

          <div className="relative container mx-auto px-4">
            <BackButton to="/" label="Back to Home" />

            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                Beige Marble Services in {cityName}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Our Services in {cityName}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="bg-card p-8 rounded-lg shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 border border-border/50"
                    >
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <Icon className="h-8 w-8 text-accent" />
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-3">
                        {service.title}
                      </h3>

                      <p className="text-muted-foreground mb-4">
                        {service.description}
                      </p>

                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                            <span className="text-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
                Areas We Serve in {cityName}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                {areas.map((area) => (
                  <div
                    key={area}
                    className="bg-card p-4 rounded-lg shadow-[var(--shadow-card)] border border-border/50"
                  >
                    <p className="text-foreground font-medium">{area}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Start Your Project?
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and quote for your {displayName} project.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="premium" onClick={handleWhatsApp}>
                <Mail className="mr-2 h-5 w-5" />
                Get a Quote
              </Button>

              <Button size="lg" variant="outline" onClick={handleCall}>
                <Phone className="mr-2 h-5 w-5" />
                Call {PHONE_NUMBER}
              </Button>

              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Contact Page
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}