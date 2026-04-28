import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type ProductApiItem = {
  id: number;
  name: string;
  slug: string;
  price?: number | null;
  category?: string | null;
  finish?: string | null;
  marble_type?: string | null;
  image?: string | null;
  description?: string | null;
};

const fallbackProducts: ProductApiItem[] = [
  {
    id: 1,
    name: "Omani Beige Marble",
    slug: "omani-beige-marble",
    description: "Premium beige marble with warm tones and elegant natural veining.",
    price: null,
    image: null,
  },
  {
    id: 2,
    name: "Armani Beige Marble",
    slug: "armani-beige-marble",
    description: "Luxury beige marble with distinctive patterns for high-end spaces.",
    price: null,
    image: null,
  },
  {
    id: 3,
    name: "Burdur Beige Marble",
    slug: "burdur-beige-marble",
    description: "Elegant beige marble suitable for flooring, walls, and counters.",
    price: null,
    image: null,
  },
];

function resolveImage(url?: string | null) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

function formatPrice(price?: number | null) {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Request Quote";
  }

  return `AED ${Number(price).toLocaleString("en-AE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export default function ProductCarousel() {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState<ProductApiItem[]>(fallbackProducts);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const response = await fetch(`${API_BASE}/api/product/list.php?lang=en&page=1&limit=12&sort=newest`);
        if (!response.ok) throw new Error("Failed to load products");

        const data: { items?: ProductApiItem[] } = await response.json();
        const items = Array.isArray(data.items) ? data.items : [];

        if (items.length && isMounted) {
          setFeaturedProducts(items);
        }
      } catch {
        if (isMounted) {
          setFeaturedProducts(fallbackProducts);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our premium collection of beige marble products
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {featuredProducts.map((product) => {
              const image = resolveImage(product.image);

              return (
                <CarouselItem key={product.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300 h-full">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="aspect-square bg-gradient-to-br from-secondary/30 to-accent/20 rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                        {image ? (
                          <img
                            src={image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-4xl">🏛️</span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-foreground mb-2">
                        {product.name}
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                        {product.description ||
                          [product.category, product.finish, product.marble_type].filter(Boolean).join(" • ") ||
                          "Premium beige marble product for elegant residential and commercial projects."}
                      </p>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-lg font-bold text-accent">
                          {formatPrice(product.price)}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/product/${product.slug}`)}
                        >
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-0" />
          <CarouselNext className="right-0" />
        </Carousel>

        <div className="text-center mt-8">
          <Button variant="premium" size="lg" onClick={() => navigate("/products")}>
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}