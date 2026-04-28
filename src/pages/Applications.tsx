import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import bathroomApp from "@/assets/bathroom-application.jpg";
import kitchenApp from "@/assets/kitchen-application.jpg";
import flooringApp from "@/assets/flooring-application.jpg";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type ApplicationApiItem = {
  application_area_id: number;
  value: string;
  slug: string;
  language?: string;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  description_paragraph?: string | null;
  featured_image?: string | null;
};

type ApplicationCard = {
  title: string;
  description: string;
  image: string;
  suitableTypes: string;
  slug: string;
};

const fallbackApplications: ApplicationCard[] = [
  {
    title: "Beige Marble Flooring",
    description: "Transform spaces with elegant and durable marble flooring that stands the test of time",
    image: flooringApp,
    suitableTypes: "Omani Beige, Burdur Beige, Tundra Beige",
    slug: "flooring",
  },
  {
    title: "Beige Marble Kitchen",
    description: "Create stunning kitchens with heat-resistant marble countertops and backsplashes",
    image: kitchenApp,
    suitableTypes: "Armani Beige, Royal Beige, Diana Beige",
    slug: "kitchen-countertops",
  },
  {
    title: "Beige Marble Bathroom",
    description: "Design luxurious bathrooms with water-resistant marble surfaces",
    image: bathroomApp,
    suitableTypes: "Omani Beige, Vanilla Beige, Nestos Beige",
    slug: "bathroom-vanity",
  },
];

function resolveImage(url?: string | null, fallback = flooringApp) {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

function getFallbackImageByTitle(title: string) {
  const lower = title.toLowerCase();

  if (lower.includes("bath") || lower.includes("vanity") || lower.includes("shower")) {
    return bathroomApp;
  }

  if (lower.includes("kitchen") || lower.includes("counter")) {
    return kitchenApp;
  }

  return flooringApp;
}

function getSuitableTypes(title: string, description?: string | null) {
  const combined = `${title} ${description || ""}`.toLowerCase();

  if (combined.includes("bath") || combined.includes("vanity") || combined.includes("shower")) {
    return "Omani Beige, Vanilla Beige, Nestos Beige";
  }

  if (combined.includes("kitchen") || combined.includes("counter")) {
    return "Armani Beige, Royal Beige, Diana Beige";
  }

  if (combined.includes("floor")) {
    return "Omani Beige, Burdur Beige, Tundra Beige";
  }

  return "Omani Beige, Burdur Beige, Armani Beige";
}

export default function Applications() {
  const [apiItems, setApiItems] = useState<ApplicationApiItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadApplications() {
      try {
        setLoading(true);

        const response = await fetch(`${API_BASE}/api/application/list.php?lang=en`);

        if (!response.ok) {
          throw new Error("Failed to load applications");
        }

        const data: { items?: ApplicationApiItem[] } = await response.json();

        if (isMounted) {
          setApiItems(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (isMounted) {
          setApiItems([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadApplications();

    return () => {
      isMounted = false;
    };
  }, []);

  const applications = useMemo<ApplicationCard[]>(() => {
    if (!apiItems.length) return fallbackApplications;

    return apiItems.map((item) => {
      const title = item.value || item.meta_title || "Beige Marble Application";
      const description =
        item.description_paragraph ||
        item.meta_description ||
        "Discover how beige marble can enhance this application with elegance, durability, and timeless natural beauty.";

      return {
        title,
        description,
        image: resolveImage(item.featured_image, getFallbackImageByTitle(title)),
        suitableTypes: getSuitableTypes(title, description),
        slug: item.slug,
      };
    });
  }, [apiItems]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
              Beige Marble Applications
            </h1>

            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Discover how beige marble can enhance every corner of your space
            </p>

            {loading ? (
              <p className="text-sm text-muted-foreground text-center mt-4">
                Loading latest application data...
              </p>
            ) : null}
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="space-y-12">
              {applications.map((app, index) => (
                <div
                  key={`${app.slug}-${index}`}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <Link to={`/applications/${app.slug}`}>
                      <Card className="overflow-hidden shadow-[var(--shadow-elegant)] hover:shadow-2xl transition-shadow">
                        <img
                          src={app.image}
                          alt={app.title}
                          className="w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </Card>
                    </Link>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="text-3xl font-bold text-foreground mb-4">
                      {app.title}
                    </h2>

                    <p className="text-lg text-muted-foreground mb-6">
                      {app.description}
                    </p>

                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-2">
                        Best Suitable Types:
                      </h3>
                      <p className="text-muted-foreground">{app.suitableTypes}</p>
                    </div>

                    <Link to={`/applications/${app.slug}`}>
                      <Button variant="premium">
                        View Application Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {!applications.length && !loading ? (
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-bold mb-3">No applications found</h2>
                  <p className="text-muted-foreground">
                    Application data is not available right now. Please check your API or database records.
                  </p>
                </CardContent>
              </Card>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}