import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Factory,
  Truck,
  Wrench,
  MessageSquare,
  Building2,
  Store,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type ServiceApiItem = {
  s_id: number;
  slug: string;
  meta_title: string;
  meta_description?: string | null;
};

type ServiceCard = {
  id: string;
  title: string;
  description: string;
  icon: typeof Building2;
  slug: string;
};

export default function Services() {
  const { t, i18n } = useTranslation();
  const [apiServices, setApiServices] = useState<ServiceApiItem[]>([]);
  const [loading, setLoading] = useState(true);

  const lang = i18n.language?.split("-")[0] || "en";

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  const fallbackServices: ServiceCard[] = [
    {
      id: "material-supply",
      title: t("services.materialSupply"),
      description: t("services.materialSupplyDesc"),
      icon: Building2,
      slug: "material-supply",
    },
    {
      id: "fabrication",
      title: t("services.fabrication"),
      description: t("services.fabricationDesc"),
      icon: Factory,
      slug: "fabrication",
    },
    {
      id: "delivery",
      title: t("services.delivery"),
      description: t("services.deliveryDesc"),
      icon: Truck,
      slug: "delivery",
    },
    {
      id: "installation",
      title: t("services.installation"),
      description: t("services.installationDesc"),
      icon: Wrench,
      slug: "installation",
    },
    {
      id: "consultation",
      title: t("services.consultation"),
      description: t("services.consultationDesc"),
      icon: MessageSquare,
      slug: "consultation",
    },
    {
      id: "showroom",
      title: t("services.showroom"),
      description: t("services.showroomDesc"),
      icon: Store,
      slug: "showroom",
    },
  ];

  const iconBySlug: Record<string, typeof Building2> = {
    "material-supply": Building2,
    fabrication: Factory,
    delivery: Truck,
    installation: Wrench,
    consultation: MessageSquare,
    showroom: Store,
  };

  useEffect(() => {
    let isMounted = true;

    async function loadServices() {
      try {
        setLoading(true);

        const response = await fetch(`${API_BASE}/api/services/list.php?lang=${lang}&limit=50`);

        if (!response.ok) {
          throw new Error("Failed to load services");
        }

        const data: { items?: ServiceApiItem[] } = await response.json();

        if (isMounted) {
          setApiServices(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (isMounted) {
          setApiServices([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      isMounted = false;
    };
  }, [lang]);

  const services = useMemo<ServiceCard[]>(() => {
    if (!apiServices.length) return fallbackServices;

    return apiServices.map((service) => ({
      id: String(service.s_id),
      title: service.meta_title || service.slug,
      description:
        service.meta_description ||
        "Premium beige marble service for residential, commercial, and luxury projects across the UAE.",
      icon: iconBySlug[service.slug] || Building2,
      slug: service.slug,
    }));
  }, [apiServices, fallbackServices]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                {t("services.title")}
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {t("services.subtitle")}
              </p>

              {loading ? (
                <p className="text-sm text-muted-foreground mt-4">
                  Loading latest services...
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Card
                    key={service.id}
                    className="group hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
                  >
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        {service.title}
                      </h3>

                      <p className="text-muted-foreground mb-6">
                        {service.description}
                      </p>

                      <Link to={getLocalizedPath(`/services/${service.slug}`)}>
                        <Button
                          variant="outline"
                          className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        >
                          {t("services.learnMore")}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                {t("services.whyChooseOurServices")}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: t("services.yearsExperience"),
                    description: t("services.yearsExperienceDesc"),
                  },
                  {
                    title: t("services.qualityAssurance"),
                    description: t("services.qualityAssuranceDesc"),
                  },
                  {
                    title: t("services.competitivePricing"),
                    description: t("services.competitivePricingDesc"),
                  },
                  {
                    title: t("services.endToEndSupport"),
                    description: t("services.endToEndSupportDesc"),
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {t("services.readyToStart")}
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("services.readyToStartDesc")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={getLocalizedPath("/contact")}>
                <Button variant="premium" size="lg">
                  {t("services.getFreeQuote")}
                </Button>
              </Link>

              <a href="tel:+971506124240">
                <Button variant="outline" size="lg">
                  {t("services.callNow")}
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}