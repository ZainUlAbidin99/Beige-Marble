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
import { Package, CheckCircle2, ImageIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const WHATSAPP_NUMBER = "971506124240";
const PHONE_NUMBER = "+971506124240";

type ApplicationItem = {
  application_area_id: number;
  value: string;
  slug: string;
  language: string;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  description_paragraph: string | null;
  long_content_html: string | null;
};

type ApplicationImage = {
  image_id: number;
  image_url: string;
  is_featured: number;
};

type ApplicationFaq = {
  faq_id: number;
  question: string;
  answer_html: string;
};

type ApplicationProduct = {
  product_id: number;
  name: string;
  slug: string;
  meta_title: string | null;
  meta_description: string | null;
  price: number | null;
  marble_type_id: number | null;
};

type RelatedApplication = {
  application_area_id: number;
  value: string;
  slug: string;
  meta_title: string | null;
  meta_description: string | null;
  featured_image: string | null;
};

type ApiResponse = {
  item: ApplicationItem | null;
  images: ApplicationImage[];
  faqs: ApplicationFaq[];
  products: ApplicationProduct[];
  related: RelatedApplication[];
  pricing?: {
    low_price: number | null;
    high_price: number | null;
    offer_count: number;
  };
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

export default function ApplicationDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const lang = i18n.language?.split("-")[0] || "en";

  const [item, setItem] = useState<ApplicationItem | null>(null);
  const [images, setImages] = useState<ApplicationImage[]>([]);
  const [faqs, setFaqs] = useState<ApplicationFaq[]>([]);
  const [products, setProducts] = useState<ApplicationProduct[]>([]);
  const [related, setRelated] = useState<RelatedApplication[]>([]);
  const [pricing, setPricing] = useState<ApiResponse["pricing"]>();
  const [loading, setLoading] = useState(true);

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  useEffect(() => {
    let isMounted = true;

    async function loadApplication() {
      if (!slug) return;

      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/application/detail.php?slug=${encodeURIComponent(slug)}&lang=${encodeURIComponent(lang)}`
        );

        if (!response.ok) {
          throw new Error("Failed to load application");
        }

        const data: ApiResponse = await response.json();

        if (isMounted) {
          setItem(data.item || null);
          setImages(Array.isArray(data.images) ? data.images : []);
          setFaqs(Array.isArray(data.faqs) ? data.faqs : []);
          setProducts(Array.isArray(data.products) ? data.products : []);
          setRelated(Array.isArray(data.related) ? data.related : []);
          setPricing(data.pricing);
        }
      } catch {
        if (isMounted) {
          setItem(null);
          setImages([]);
          setFaqs([]);
          setProducts([]);
          setRelated([]);
          setPricing(undefined);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadApplication();

    return () => {
      isMounted = false;
    };
  }, [slug, lang]);

  const mainImage = useMemo(() => {
    return images[0]?.image_url ? resolveImage(images[0].image_url) : "";
  }, [images]);

  const requestQuote = () => {
    const name = item?.value || "application area";
    const message = `I need beige marble options for ${name}. Please share products, pricing, availability, delivery and installation details.\n\nPage Link: ${window.location.href}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h1 className="text-2xl font-bold mb-2">Loading Application...</h1>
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
            <h1 className="text-3xl font-bold mb-4">Application Not Found</h1>
            <p className="text-muted-foreground mb-6">
              This application page is not available or the slug is incorrect.
            </p>
            <Button onClick={() => navigate(getLocalizedPath("/applications"))}>
              Back to Applications
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const pageTitle = item.meta_title || item.value;
  const pageDescription =
    item.meta_description ||
    item.description_paragraph ||
    stripHtml(item.long_content_html) ||
    `${item.value} beige marble application details, related products and FAQs.`;

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={pageTitle}
        description={pageDescription}
        keywords={item.meta_keywords || `${item.value}, beige marble application`}
      />

      <Navbar />

      <main className="flex-1">
        <section className="relative py-12 md:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton to={getLocalizedPath("/applications")} label="Back to Applications" />

            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <Badge className="mb-4" variant="outline">
                  Beige Marble Application
                </Badge>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                  {item.value}
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground mb-8">
                  {item.description_paragraph ||
                    item.meta_description ||
                    `Explore premium beige marble solutions for ${item.value}.`}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button size="lg" variant="premium" onClick={requestQuote}>
                    Get Free Quote
                  </Button>

                  <a href={`tel:${PHONE_NUMBER}`}>
                    <Button size="lg" variant="outline">
                      Call {PHONE_NUMBER}
                    </Button>
                  </a>
                </div>

                {pricing ? (
                  <div className="flex flex-wrap gap-3">
                    {pricing.low_price ? (
                      <Badge variant="secondary">
                        From {formatPrice(pricing.low_price)}
                      </Badge>
                    ) : null}

                    {pricing.high_price ? (
                      <Badge variant="secondary">
                        Up to {formatPrice(pricing.high_price)}
                      </Badge>
                    ) : null}

                    <Badge variant="secondary">
                      {pricing.offer_count || products.length} related products
                    </Badge>
                  </div>
                ) : null}
              </div>

              <div className="relative rounded-xl overflow-hidden shadow-2xl bg-secondary/20 min-h-[320px] flex items-center justify-center">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={item.value}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-24 h-24 text-muted-foreground/30" />
                )}
              </div>
            </div>
          </div>
        </section>

        {item.long_content_html ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  About {item.value}
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: item.long_content_html }}
                />
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Why Choose Beige Marble for {item.value}?
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                "Elegant natural beige tones for timeless interiors",
                "Suitable for residential and commercial projects",
                "Multiple marble types, finishes and thickness options",
                "Professional fabrication and installation support",
                "Durable surface when properly installed and sealed",
                "Custom sizes and project-specific recommendations",
              ].map((benefit) => (
                <Card key={benefit} className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-muted-foreground">{benefit}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {images.length > 1 ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Inspiration Gallery
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {images.map((image) => (
                  <Card key={image.image_id} className="overflow-hidden">
                    <img
                      src={resolveImage(image.image_url)}
                      alt={item.value}
                      className="w-full h-72 object-cover"
                    />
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
                Recommended Products
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Card
                    key={product.product_id}
                    className="hover:shadow-[var(--shadow-elegant)] transition-all cursor-pointer"
                    onClick={() => navigate(getLocalizedPath(`/product/${product.slug}`))}
                  >
                    <CardContent className="p-6">
                      <div className="aspect-square bg-secondary/20 rounded-lg mb-4 flex items-center justify-center">
                        <Package className="w-12 h-12 text-muted-foreground/30" />
                      </div>

                      <h3 className="text-xl font-bold mb-2">{product.name}</h3>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {product.meta_description ||
                          `Premium marble product suitable for ${item.value}.`}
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

        {related.length > 0 ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Related Applications
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((relatedItem) => (
                  <Link
                    key={relatedItem.application_area_id}
                    to={getLocalizedPath(`/applications/${relatedItem.slug}`)}
                  >
                    <Card className="overflow-hidden hover:shadow-[var(--shadow-elegant)] transition-all h-full">
                      <div className="aspect-video bg-secondary/20 flex items-center justify-center overflow-hidden">
                        {relatedItem.featured_image ? (
                          <img
                            src={resolveImage(relatedItem.featured_image)}
                            alt={relatedItem.value}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-12 h-12 text-muted-foreground/30" />
                        )}
                      </div>

                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-2">{relatedItem.value}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {relatedItem.meta_description ||
                            `Explore beige marble options for ${relatedItem.value}.`}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Planning a {item.value} Project?
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Contact us for material selection, pricing, delivery and installation support.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="premium" onClick={requestQuote}>
                  Request Free Quote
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