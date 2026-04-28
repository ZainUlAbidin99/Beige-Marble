import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import kitchenApp from "@/assets/kitchen-application.jpg";
import bathroomApp from "@/assets/bathroom-application.jpg";
import flooringApp from "@/assets/flooring-application.jpg";
import kitchenDetail from "@/assets/applications/kitchen-detail.jpg";
import bathroomDetail from "@/assets/applications/bathroom-detail.jpg";
import flooringDetail from "@/assets/applications/flooring-detail.jpg";
import omaniBeige from "@/assets/omani-beige.jpg";
import burdurBeige from "@/assets/burdur-beige.jpg";
import armaniBeige from "@/assets/armani-beige.jpg";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type GalleryItem = {
  image: string;
  title: string;
  category: string;
  link?: string;
};

type ApplicationApiItem = {
  application_area_id: number;
  value: string;
  slug: string;
  meta_title?: string | null;
  meta_description?: string | null;
  featured_image?: string | null;
};

type MarbleTypeApiItem = {
  marble_type_id: number;
  value: string;
  slug: string;
  image_url?: string | null;
  image_caption?: string | null;
  image_alt_image_description?: string | null;
};

const fallbackGalleryItems: GalleryItem[] = [
  { image: kitchenApp, title: "Modern Kitchen", category: "Kitchen", link: "/applications/kitchen-countertops" },
  { image: bathroomApp, title: "Luxury Bathroom", category: "Bathroom", link: "/applications/bathroom-vanity" },
  { image: flooringApp, title: "Elegant Flooring", category: "Flooring", link: "/applications/flooring" },
  { image: kitchenDetail, title: "Kitchen Countertop", category: "Kitchen", link: "/applications/kitchen-countertops" },
  { image: bathroomDetail, title: "Bathroom Vanity", category: "Bathroom", link: "/applications/bathroom-vanity" },
  { image: flooringDetail, title: "Marble Flooring", category: "Flooring", link: "/applications/flooring" },
  { image: omaniBeige, title: "Omani Beige Marble", category: "Marble Types", link: "/types/omani-beige" },
  { image: burdurBeige, title: "Burdur Beige Marble", category: "Marble Types", link: "/types/burdur-beige" },
  { image: armaniBeige, title: "Armani Beige Marble", category: "Marble Types", link: "/types/armani-beige" },
];

function resolveImage(url?: string | null, fallback = kitchenApp) {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

function getApplicationCategory(title: string) {
  const lower = title.toLowerCase();

  if (lower.includes("kitchen") || lower.includes("countertop")) return "Kitchen";
  if (lower.includes("bath") || lower.includes("vanity") || lower.includes("shower")) return "Bathroom";
  if (lower.includes("floor")) return "Flooring";

  return "Application";
}

function GalleryCard({ item }: { item: GalleryItem }) {
  const card = (
    <Card className="overflow-hidden group hover:shadow-[var(--shadow-elegant)] transition-all duration-300 h-full">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
        <p className="text-sm text-accent">{item.category}</p>
      </CardContent>
    </Card>
  );

  if (!item.link) return card;

  return (
    <Link to={item.link} className="block h-full">
      {card}
    </Link>
  );
}

function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <GalleryCard key={`${item.title}-${index}`} item={item} />
      ))}
    </div>
  );
}

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>(fallbackGalleryItems);

  useEffect(() => {
    let isMounted = true;

    async function loadGalleryItems() {
      try {
        const [applicationsResponse, typesResponse] = await Promise.all([
          fetch(`${API_BASE}/api/application/list.php?lang=en`),
          fetch(`${API_BASE}/api/types/list.php?lang=en&limit=6`),
        ]);

        const applicationsData: { items?: ApplicationApiItem[] } = applicationsResponse.ok
          ? await applicationsResponse.json()
          : { items: [] };

        const typesData: { items?: MarbleTypeApiItem[] } = typesResponse.ok
          ? await typesResponse.json()
          : { items: [] };

        const applicationItems: GalleryItem[] = (applicationsData.items || [])
          .filter((item) => item.featured_image)
          .slice(0, 6)
          .map((item, index) => {
            const title = item.value || item.meta_title || "Marble Application";
            const fallbackImages = [kitchenApp, bathroomApp, flooringApp, kitchenDetail, bathroomDetail, flooringDetail];

            return {
              image: resolveImage(item.featured_image, fallbackImages[index % fallbackImages.length]),
              title,
              category: getApplicationCategory(title),
              link: `/applications/${item.slug}`,
            };
          });

        const typeItems: GalleryItem[] = (typesData.items || [])
          .filter((item) => item.image_url)
          .slice(0, 6)
          .map((item, index) => {
            const fallbackImages = [omaniBeige, burdurBeige, armaniBeige];

            return {
              image: resolveImage(item.image_url, fallbackImages[index % fallbackImages.length]),
              title: item.image_caption || item.value || "Beige Marble Type",
              category: "Marble Types",
              link: `/types/${item.slug}`,
            };
          });

        const combined = [...applicationItems, ...typeItems];

        if (combined.length && isMounted) {
          setItems(combined);
        }
      } catch {
        if (isMounted) {
          setItems(fallbackGalleryItems);
        }
      }
    }

    loadGalleryItems();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    return {
      all: items,
      kitchens: items.filter((item) => item.category.toLowerCase().includes("kitchen")),
      bathrooms: items.filter((item) => item.category.toLowerCase().includes("bathroom")),
      flooring: items.filter((item) => item.category.toLowerCase().includes("flooring")),
      types: items.filter((item) => item.category.toLowerCase().includes("marble types")),
    };
  }, [items]);

  const kitchens = categories.kitchens.length ? categories.kitchens : fallbackGalleryItems.filter((item) => item.category === "Kitchen");
  const bathrooms = categories.bathrooms.length ? categories.bathrooms : fallbackGalleryItems.filter((item) => item.category === "Bathroom");
  const flooring = categories.flooring.length ? categories.flooring : fallbackGalleryItems.filter((item) => item.category === "Flooring");
  const types = categories.types.length ? categories.types : fallbackGalleryItems.filter((item) => item.category === "Marble Types");

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Project Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our stunning collection of completed projects across different categories
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8 h-auto">
            <TabsTrigger value="all" className="py-3">All Projects</TabsTrigger>
            <TabsTrigger value="kitchens" className="py-3">Kitchens</TabsTrigger>
            <TabsTrigger value="bathrooms" className="py-3">Bathrooms</TabsTrigger>
            <TabsTrigger value="flooring" className="py-3">Flooring</TabsTrigger>
            <TabsTrigger value="types" className="py-3">Marble Types</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <GalleryGrid items={categories.all.length ? categories.all : fallbackGalleryItems} />
          </TabsContent>

          <TabsContent value="kitchens" className="mt-0">
            <GalleryGrid items={kitchens} />
          </TabsContent>

          <TabsContent value="bathrooms" className="mt-0">
            <GalleryGrid items={bathrooms} />
          </TabsContent>

          <TabsContent value="flooring" className="mt-0">
            <GalleryGrid items={flooring} />
          </TabsContent>

          <TabsContent value="types" className="mt-0">
            <GalleryGrid items={types} />
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Link to="/gallery">
            <button className="px-8 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-colors">
              View Full Gallery
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}