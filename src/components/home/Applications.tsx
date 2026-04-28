import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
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
  link: string;
};

const fallbackApplications: ApplicationCard[] = [
  {
    title: "Flooring",
    description: "Durable and elegant marble flooring for residential and commercial spaces",
    image: flooringApp,
    link: "/applications/flooring",
  },
  {
    title: "Kitchen Countertops",
    description: "Heat-resistant and stylish surfaces for modern kitchens",
    image: kitchenApp,
    link: "/applications/kitchen-countertops",
  },
  {
    title: "Bathroom Vanity",
    description: "Water-resistant luxury finishes for sophisticated bathrooms",
    image: bathroomApp,
    link: "/applications/bathroom-vanity",
  },
];

function resolveImage(url?: string | null, fallback = flooringApp) {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

export default function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationCard[]>(fallbackApplications);

  useEffect(() => {
    let isMounted = true;

    async function loadApplications() {
      try {
        const response = await fetch(`${API_BASE}/api/application/list.php?lang=en`);
        if (!response.ok) throw new Error("Failed to load applications");

        const data: { items?: ApplicationApiItem[] } = await response.json();

        const apiItems = Array.isArray(data.items) ? data.items.slice(0, 3) : [];

        if (!apiItems.length) return;

        const fallbackImages = [flooringApp, kitchenApp, bathroomApp];

        const mapped: ApplicationCard[] = apiItems.map((item, index) => ({
          title: item.value || item.meta_title || fallbackApplications[index]?.title || "Application",
          description:
            item.description_paragraph ||
            item.meta_description ||
            fallbackApplications[index]?.description ||
            "Premium beige marble applications for elegant residential and commercial spaces",
          image: resolveImage(item.featured_image, fallbackImages[index] || flooringApp),
          link: `/applications/${item.slug}`,
        }));

        if (isMounted) {
          setApplications(mapped);
        }
      } catch {
        if (isMounted) {
          setApplications(fallbackApplications);
        }
      }
    }

    loadApplications();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Versatile Applications
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From flooring to countertops, beige marble adds elegance to any space
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {applications.map((app, index) => (
            <Card
              key={`${app.link}-${index}`}
              className="overflow-hidden group hover:shadow-[var(--shadow-elegant)] transition-all duration-300 cursor-pointer"
              onClick={() => navigate(app.link)}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {app.title}
                </h3>
                <p className="text-muted-foreground line-clamp-3">{app.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}