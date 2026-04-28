import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import omaniBeige from "@/assets/omani-beige.jpg";
import burdurBeige from "@/assets/burdur-beige.jpg";
import armaniBeige from "@/assets/armani-beige.jpg";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type MarbleTypeApiItem = {
  marble_type_id: number;
  value: string;
  slug: string;
  language?: string;
  origin?: string | null;
  color_tone?: string | null;
  veining?: string | null;
  durability?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  image_url?: string | null;
  image_alt_image_description?: string | null;
  image_caption?: string | null;
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number;
};

type MarbleTypeCard = {
  name: string;
  slug: string;
  image: string;
  description: string;
  alt: string;
};

const fallbackMarbleTypes: MarbleTypeCard[] = [
  {
    name: "Omani Beige",
    slug: "omani-beige",
    image: omaniBeige,
    description: "Warm beige tones with subtle cream veining",
    alt: "Omani Beige marble texture",
  },
  {
    name: "Burdur Beige",
    slug: "burdur-beige",
    image: burdurBeige,
    description: "Elegant beige with fine golden veins",
    alt: "Burdur Beige marble texture",
  },
  {
    name: "Armani Beige",
    slug: "armani-beige",
    image: armaniBeige,
    description: "Luxury beige with distinctive brown patterns",
    alt: "Armani Beige marble texture",
  },
  {
    name: "Diana Beige",
    slug: "diana-beige",
    image: omaniBeige,
    description: "Classic beige with refined elegance",
    alt: "Diana Beige marble texture",
  },
  {
    name: "Tundra Beige",
    slug: "tundra-beige",
    image: burdurBeige,
    description: "Natural beige with earthy character",
    alt: "Tundra Beige marble texture",
  },
  {
    name: "Royal Beige",
    slug: "royal-beige",
    image: armaniBeige,
    description: "Premium beige for luxury applications",
    alt: "Royal Beige marble texture",
  },
];

function resolveImage(url?: string | null, fallback = omaniBeige) {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

export default function MarbleTypes() {
  const [marbleTypes, setMarbleTypes] = useState<MarbleTypeCard[]>(fallbackMarbleTypes);

  useEffect(() => {
    let isMounted = true;

    async function loadMarbleTypes() {
      try {
        const response = await fetch(`${API_BASE}/api/types/list.php?lang=en&limit=6`);
        if (!response.ok) throw new Error("Failed to load marble types");

        const data: { items?: MarbleTypeApiItem[] } = await response.json();
        const apiItems = Array.isArray(data.items) ? data.items.slice(0, 6) : [];

        if (!apiItems.length) return;

        const fallbackImages = [omaniBeige, burdurBeige, armaniBeige];

        const mapped: MarbleTypeCard[] = apiItems.map((item, index) => ({
          name: item.value || item.meta_title || fallbackMarbleTypes[index]?.name || "Beige Marble",
          slug: item.slug,
          image: resolveImage(item.image_url, fallbackImages[index % fallbackImages.length]),
          description:
            item.meta_description ||
            item.image_caption ||
            [item.origin, item.color_tone, item.veining].filter(Boolean).join(" • ") ||
            fallbackMarbleTypes[index]?.description ||
            "Premium beige marble variety for elegant interiors and exterior applications",
          alt:
            item.image_alt_image_description ||
            `${item.value || item.meta_title || "Beige marble"} marble texture`,
        }));

        if (isMounted) {
          setMarbleTypes(mapped);
        }
      } catch {
        if (isMounted) {
          setMarbleTypes(fallbackMarbleTypes);
        }
      }
    }

    loadMarbleTypes();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Our Beige Marble Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From Oman to Turkey, we source the finest beige marble varieties from renowned quarries worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marbleTypes.map((marble) => (
            <Link key={marble.slug} to={`/types/${marble.slug}`}>
              <Card className="group overflow-hidden hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:scale-[1.02] h-full">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={marble.image}
                    alt={marble.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{marble.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">{marble.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/types" className="inline-flex items-center text-accent hover:text-accent/80 font-semibold transition-colors">
            View All 25+ Marble Types
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}