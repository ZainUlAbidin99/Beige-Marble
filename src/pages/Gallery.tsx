import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LanguageSEO from "@/components/seo/LanguageSEO";
import { useTranslation } from "react-i18next";
import omaniBeige from "@/assets/omani-beige.jpg";
import burdurBeige from "@/assets/burdur-beige.jpg";
import armaniBeige from "@/assets/armani-beige.jpg";
import bathroomApp from "@/assets/bathroom-application.jpg";
import kitchenApp from "@/assets/kitchen-application.jpg";
import flooringApp from "@/assets/flooring-application.jpg";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type GalleryItem = {
  image: string;
  title: string;
  category: string;
  link?: string;
};

type MarbleTypeApiItem = {
  marble_type_id: number;
  value: string;
  slug: string;
  image_url?: string | null;
  image_alt_image_description?: string | null;
  image_caption?: string | null;
};

type ApplicationApiItem = {
  application_area_id: number;
  value: string;
  slug: string;
  meta_description?: string | null;
  featured_image?: string | null;
};

const fallbackGalleryItems: GalleryItem[] = [
  { image: omaniBeige, title: "Omani Beige Texture", category: "Texture", link: "/types/omani-beige" },
  { image: burdurBeige, title: "Burdur Beige Seamless", category: "Texture", link: "/types/burdur-beige" },
  { image: armaniBeige, title: "Armani Beige Pattern", category: "Texture", link: "/types/armani-beige" },
  { image: bathroomApp, title: "Luxury Bathroom", category: "Application", link: "/applications/bathroom-vanity" },
  { image: kitchenApp, title: "Modern Kitchen", category: "Application", link: "/applications/kitchen-countertops" },
  { image: flooringApp, title: "Elegant Flooring", category: "Application", link: "/applications/flooring" },
];

function resolveImage(url?: string | null, fallback = omaniBeige) {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

export default function Gallery() {
  const { t } = useTranslation();

  const [items, setItems] = useState<GalleryItem[]>(fallbackGalleryItems);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadGallery() {
      try {
        setLoading(true);

        const [typesResponse, applicationsResponse] = await Promise.all([
          fetch(`${API_BASE}/api/types/list.php?lang=en&limit=60`),
          fetch(`${API_BASE}/api/application/list.php?lang=en`),
        ]);

        const typesData: { items?: MarbleTypeApiItem[] } = typesResponse.ok
          ? await typesResponse.json()
          : { items: [] };

        const applicationsData: { items?: ApplicationApiItem[] } = applicationsResponse.ok
          ? await applicationsResponse.json()
          : { items: [] };

        const typeFallbackImages = [omaniBeige, burdurBeige, armaniBeige];

        const typeItems: GalleryItem[] = (typesData.items || [])
          .filter((item) => item.image_url)
          .map((item, index) => ({
            image: resolveImage(item.image_url, typeFallbackImages[index % typeFallbackImages.length]),
            title: item.image_caption || item.value || "Beige Marble Texture",
            category: "Texture",
            link: `/types/${item.slug}`,
          }));

        const applicationFallbackImages = [bathroomApp, kitchenApp, flooringApp];

        const applicationItems: GalleryItem[] = (applicationsData.items || [])
          .filter((item) => item.featured_image)
          .map((item, index) => ({
            image: resolveImage(item.featured_image, applicationFallbackImages[index % applicationFallbackImages.length]),
            title: item.value || "Beige Marble Application",
            category: "Application",
            link: `/applications/${item.slug}`,
          }));

        const merged = [...typeItems, ...applicationItems];

        if (isMounted) {
          setItems(merged.length ? merged : fallbackGalleryItems);
        }
      } catch {
        if (isMounted) {
          setItems(fallbackGalleryItems);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadGallery();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(items.map((item) => item.category)))];
  }, [items]);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={t("gallery.title")}
        description={t("gallery.subtitle")}
        keywords="marble gallery, beige marble textures, marble installation photos"
      />

      <Navbar />

      <main className="flex-1">
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
              {t("gallery.title")}
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              {t("gallery.subtitle")}
            </p>

            {loading ? (
              <p className="text-sm text-muted-foreground text-center mt-4">
                Loading latest gallery images...
              </p>
            ) : null}
          </div>
        </section>

        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full border text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? "bg-accent text-accent-foreground border-accent"
                      : "bg-card text-foreground border-border hover:bg-accent/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => {
                const card = (
                  <div className="group relative overflow-hidden rounded-lg shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 cursor-pointer">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-6 text-primary-foreground">
                        <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                        <p className="text-sm text-primary-foreground/80">{item.category}</p>
                      </div>
                    </div>
                  </div>
                );

                if (!item.link) {
                  return <div key={`${item.title}-${index}`}>{card}</div>;
                }

                return (
                  <Link key={`${item.title}-${index}`} to={item.link}>
                    {card}
                  </Link>
                );
              })}
            </div>

            {!filteredItems.length && !loading ? (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-foreground mb-2">No images found</h2>
                <p className="text-muted-foreground">
                  Gallery images are not available for this category.
                </p>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}