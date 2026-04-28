import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LanguageSEO from "@/components/seo/LanguageSEO";
import BackButton from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Package, CheckCircle2, MapPin, Palette, Waves, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const WHATSAPP_NUMBER = "971506124240";
const PHONE_NUMBER = "+971506124240";

type TypeImage = {
  image_id: number;
  image_url: string;
  image_alt_image_description?: string | null;
  image_caption?: string | null;
};

type TypeFaq = {
  faq_id: number;
  question: string;
  answer_html: string;
};

type TypeItem = {
  marble_type_id: number;
  value: string;
  slug: string;
  language: string;
  origin: string | null;
  color_tone: string | null;
  veining: string | null;
  durability: string | null;
  available_finished_html: string | null;
  available_sizes_html: string | null;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  html_long_content: string | null;
  images?: TypeImage[];
  faqs?: TypeFaq[];
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number | null;
};

type TypeProduct = {
  product_id: number;
  name: string;
  slug: string;
  price: number | null;
  image: string | null;
  finish: string | null;
  category: string | null;
  marble_type: string | null;
};

type ApiResponse = {
  item: TypeItem | null;
  products: TypeProduct[];
};

function resolveImage(url?: string | null) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) {
    return url;
  }
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function formatPrice(price?: number | null) {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Request Quote";
  }

  return `AED ${Number(price).toLocaleString("en-AE")}`;
}

export default function TypeDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const lang = i18n.language?.split("-")[0] || "en";

  const [item, setItem] = useState<TypeItem | null>(null);
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  useEffect(() => {
    let isMounted = true;

    async function loadType() {
      if (!slug) return;

      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/types/detail.php?slug=${encodeURIComponent(slug)}&lang=${encodeURIComponent(lang)}`
        );

        if (!response.ok) {
          throw new Error("Failed to load marble type");
        }

        const data: ApiResponse = await response.json();

        if (isMounted) {
          setItem(data.item || null);
          setProducts(Array.isArray(data.products) ? data.products : []);
        }
      } catch {
        if (isMounted) {
          setItem(null);
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadType();

    return () => {
      isMounted = false;
    };
  }, [slug, lang]);

  const images = Array.isArray(item?.images) ? item?.images || [] : [];
  const faqs = Array.isArray(item?.faqs) ? item?.faqs || [] : [];

  const mainImage = useMemo(() => {
    return images[0]?.image_url ? resolveImage(images[0].image_url) : "";
  }, [images]);

  const pageTitle = item?.meta_title || item?.value || "Marble Type";
  const pageDescription =
    item?.meta_description ||
    stripHtml(item?.html_long_content) ||
    `${item?.value || "Beige marble"} details, finishes, sizes, applications, and related products.`;

  const requestQuote = () => {
    const name = item?.value || "marble type";
    const message = `I want to know price and availability for ${name}.\n\nPage Link: ${window.location.href}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h1 className="text-2xl font-bold mb-2">Loading Marble Type...</h1>
            <p className="text-muted-foreground">Fetching latest data from database.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-3xl font-bold mb-4">Marble Type Not Found</h1>
            <p className="text-muted-foreground mb-6">
              This marble type is not available or the slug is incorrect.
            </p>
            <Button onClick={() => navigate(getLocalizedPath("/types"))}>
              Back to Types
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={pageTitle}
        description={pageDescription}
        keywords={item.meta_keywords || `${item.value}, beige marble, marble type`}
      />

      <Navbar />

      <main className="flex-1">
        <section className="relative py-12 md:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton to={getLocalizedPath("/types")} label="Back to Types" />

            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div>
                <Badge className="mb-4" variant="outline">
                  {item.origin || "Premium Beige Marble"}
                </Badge>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                  {item.value}
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground mb-8">
                  {item.meta_description ||
                    stripHtml(item.html_long_content) ||
                    `${item.value} is a premium beige marble suitable for flooring, countertops, bathrooms, wall cladding, and luxury interiors.`}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button size="lg" variant="premium" onClick={requestQuote}>
                    Get Price Quote
                  </Button>

                  <a href={`tel:${PHONE_NUMBER}`}>
                    <Button size="lg" variant="outline">
                      Call {PHONE_NUMBER}
                    </Button>
                  </a>
                </div>

                {(item.low_price || item.high_price || item.offer_count) ? (
                  <div className="flex flex-wrap gap-3">
                    {item.low_price ? (
                      <Badge variant="secondary">
                        From {formatPrice(item.low_price)}
                      </Badge>
                    ) : null}

                    {item.high_price ? (
                      <Badge variant="secondary">
                        Up to {formatPrice(item.high_price)}
                      </Badge>
                    ) : null}

                    {item.offer_count ? (
                      <Badge variant="secondary">
                        {item.offer_count} related products
                      </Badge>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <div className="relative rounded-xl overflow-hidden shadow-2xl bg-secondary/20 min-h-[320px] flex items-center justify-center">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={images[0]?.image_alt_image_description || item.value}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Package className="w-24 h-24 text-muted-foreground/30" />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Key Characteristics
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-3">Origin</h3>
                <p className="text-sm text-muted-foreground">
                  {item.origin || "Available on request"}
                </p>
              </Card>

              <Card className="p-6">
                <Palette className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-3">Color Tone</h3>
                <p className="text-sm text-muted-foreground">
                  {item.color_tone || "Beige / Cream"}
                </p>
              </Card>

              <Card className="p-6">
                <Waves className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-3">Veining</h3>
                <p className="text-sm text-muted-foreground">
                  {item.veining || "Natural marble veining"}
                </p>
              </Card>

              <Card className="p-6">
                <ShieldCheck className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-3">Durability</h3>
                <p className="text-sm text-muted-foreground">
                  {item.durability || "Suitable for premium projects"}
                </p>
              </Card>
            </div>
          </div>
        </section>

        {(item.available_finished_html || item.available_sizes_html) ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Available Finishes & Sizes
              </h2>

              <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-4">Available Finishes</h3>
                    {item.available_finished_html ? (
                      <div
                        className="prose prose-stone max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: item.available_finished_html,
                        }}
                      />
                    ) : (
                      <p className="text-muted-foreground">
                        Polished, Honed, Satin, Natural and custom finishes available on request.
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-4">Available Sizes</h3>
                    {item.available_sizes_html ? (
                      <div
                        className="prose prose-stone max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: item.available_sizes_html,
                        }}
                      />
                    ) : (
                      <p className="text-muted-foreground">
                        Tiles, slabs and custom-cut sizes available on request.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        ) : null}

        {item.html_long_content ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  About {item.value}
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: item.html_long_content }}
                />
              </div>
            </div>
          </section>
        ) : null}

        {images.length > 1 ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Gallery
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {images.map((image) => (
                  <Card key={image.image_id} className="overflow-hidden">
                    <img
                      src={resolveImage(image.image_url)}
                      alt={image.image_alt_image_description || item.value}
                      className="w-full h-72 object-cover"
                    />

                    {image.image_caption ? (
                      <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground">
                          {image.image_caption}
                        </p>
                      </CardContent>
                    ) : null}
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {products.length > 0 ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Related Products
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Card
                    key={product.product_id}
                    className="overflow-hidden hover:shadow-[var(--shadow-elegant)] transition-all cursor-pointer"
                    onClick={() => navigate(getLocalizedPath(`/product/${product.slug}`))}
                  >
                    <div className="aspect-square bg-secondary/20 flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img
                          src={resolveImage(product.image)}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="w-12 h-12 text-muted-foreground/30" />
                      )}
                    </div>

                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2">{product.name}</h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        {product.category || product.finish || item.value}
                      </p>

                      <div className="flex items-center justify-between gap-3">
                        <span className="font-bold text-accent">
                          {formatPrice(product.price)}
                        </span>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(getLocalizedPath(`/product/${product.slug}`));
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {faqs.length > 0 ? (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">
                  Frequently Asked Questions
                </h2>

                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq) => (
                    <AccordionItem
                      key={faq.faq_id}
                      value={`faq-${faq.faq_id}`}
                      className="bg-card rounded-lg px-6 border border-border"
                    >
                      <AccordionTrigger className="text-left font-semibold">
                        {faq.question}
                      </AccordionTrigger>

                      <AccordionContent>
                        <div
                          className="text-muted-foreground leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: faq.answer_html }}
                        />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Order {item.value}?
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Contact us for pricing, samples, delivery, fabrication and installation support.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="premium" onClick={requestQuote}>
                  Request Price Quote
                </Button>

                <Link to={getLocalizedPath("/contact")}>
                  <Button size="lg" variant="outline">
                    Contact Sales Team
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}