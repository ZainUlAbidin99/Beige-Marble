import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/ui/back-button";
import { Check, HelpCircle, Package, Ruler, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const PHONE_NUMBER = "+971506124240";
const WHATSAPP_NUMBER = "971506124240";

type MarbleTypeImage = {
  image_id: number;
  image_url: string;
  image_alt_image_description?: string | null;
  image_caption?: string | null;
};

type MarbleTypeFaq = {
  faq_id: number;
  question: string;
  answer_html: string;
};

type MarbleTypeProduct = {
  product_id: number;
  name: string;
  slug: string;
  price?: number | null;
  image?: string | null;
  finish?: string | null;
  category?: string | null;
  marble_type?: string | null;
};

type MarbleTypeDetail = {
  marble_type_id: number;
  value: string;
  slug: string;
  language: string;
  origin?: string | null;
  color_tone?: string | null;
  veining?: string | null;
  durability?: string | null;
  available_finished_html?: string | null;
  available_sizes_html?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  html_long_content?: string | null;
  images?: MarbleTypeImage[];
  faqs?: MarbleTypeFaq[];
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number | null;
};

type ApiResponse = {
  item?: MarbleTypeDetail | null;
  products?: MarbleTypeProduct[];
};

type TypeDetailTemplateProps = {
  slug?: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackImage?: string;
  featureBacklink?: {
    href: string;
    anchor: string;
  };
};

function resolveImage(url?: string | null, fallback = "/placeholder.svg") {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) {
    return url;
  }
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

function splitHtmlToItems(html?: string | null) {
  const clean = stripHtml(html);
  if (!clean) return [];
  return clean
    .split(/[,|•\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatPrice(price?: number | null) {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Request Quote";
  }
  return `AED ${Number(price).toLocaleString("en-AE")}`;
}

export default function TypeDetailTemplate({
  slug: slugProp,
  fallbackTitle = "Beige Marble",
  fallbackDescription = "Premium beige marble for luxury residential and commercial applications.",
  fallbackImage = "/placeholder.svg",
  featureBacklink,
}: TypeDetailTemplateProps) {
  const params = useParams();
  const { i18n } = useTranslation();

  const slug = slugProp || params.slug || "";
  const lang = i18n.language?.split("-")[0] || "en";

  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const item = data?.item || null;
  const products = Array.isArray(data?.products) ? data?.products || [] : [];
  const images = Array.isArray(item?.images) ? item?.images || [] : [];
  const faqs = Array.isArray(item?.faqs) ? item?.faqs || [] : [];

  const title = item?.value || fallbackTitle;
  const description = item?.meta_description || fallbackDescription;
  const mainImage = resolveImage(images[0]?.image_url, fallbackImage);

  const finishes = useMemo(
    () => splitHtmlToItems(item?.available_finished_html),
    [item?.available_finished_html]
  );

  const sizes = useMemo(
    () => splitHtmlToItems(item?.available_sizes_html),
    [item?.available_sizes_html]
  );

  useEffect(() => {
    let isMounted = true;

    async function loadDetail() {
      if (!slug) return;

      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/types/detail.php?slug=${encodeURIComponent(slug)}&lang=${encodeURIComponent(lang)}&limit=24`
        );

        if (!response.ok) {
          throw new Error("Failed to load type detail");
        }

        const json: ApiResponse = await response.json();

        if (isMounted) {
          setData(json);
        }
      } catch {
        if (isMounted) {
          setData(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDetail();

    return () => {
      isMounted = false;
    };
  }, [slug, lang]);

  const requestQuote = () => {
    const message = `I want a price quote for ${title}. Please share availability, sizes, finishes, and delivery details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const requestSample = () => {
    const message = `I want to request a sample/catalogue for ${title}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const characteristics = [
    {
      label: "Origin",
      value: item?.origin || "Available on request",
    },
    {
      label: "Color Tone",
      value: item?.color_tone || "Natural beige tone",
    },
    {
      label: "Veining",
      value: item?.veining || "Natural marble veining",
    },
    {
      label: "Durability",
      value: item?.durability || "Suitable for premium applications",
    },
  ];

  const featureList = [
    `${title} offers a timeless beige marble appearance.`,
    "Suitable for residential, commercial, and hospitality projects.",
    "Available in multiple finishes depending on stock and project requirements.",
    "Can be used for flooring, wall cladding, countertops, vanities, and custom fabrication.",
    "Natural stone variation makes every slab unique.",
    featureBacklink ? (
      <>
        Professional supply, fabrication, delivery, and{" "}
        <a
          href={featureBacklink.href}
          className="font-medium text-foreground underline underline-offset-2 hover:text-accent"
        >
          {featureBacklink.anchor}
        </a>{" "}
        are available across the UAE.
      </>
    ) : (
      "Professional supply, fabrication, delivery, and installation available across UAE."
    ),
  ];

  const applicationList = [
    "Kitchen Countertops & Islands",
    "Bathroom Vanity Tops",
    "Flooring - Residential & Commercial",
    "Wall Cladding & Feature Walls",
    "Table Tops & Furniture",
    "Reception Desks",
    "Staircases",
    "Fireplace Surrounds",
    "Decorative Elements",
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        <section className="relative py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton to="/types" label="Back to Types" />

            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div>
                <Badge className="mb-4" variant="outline">
                  {item?.origin ? `${item.origin} Beige Marble` : "Premium Beige Marble"}
                </Badge>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                  {title}
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground mb-8">
                  {description}
                </p>

                {item?.low_price || item?.high_price ? (
                  <div className="mb-6 inline-flex items-center gap-2 bg-accent/10 px-5 py-3 rounded-full">
                    <Package className="h-5 w-5 text-accent" />
                    <span className="font-semibold text-foreground">
                      {item.low_price && item.high_price
                        ? `Price range: AED ${item.low_price} - AED ${item.high_price}`
                        : `From AED ${item.low_price || item.high_price}`}
                    </span>
                    {item.offer_count ? (
                      <span className="text-muted-foreground">
                        ({item.offer_count} offers)
                      </span>
                    ) : null}
                  </div>
                ) : null}

                {loading ? (
                  <p className="text-sm text-muted-foreground mb-6">
                    Loading latest marble details...
                  </p>
                ) : null}

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button size="lg" onClick={requestQuote}>
                    Get Price Quote
                  </Button>

                  <Button size="lg" variant="outline" onClick={requestSample}>
                    Request Sample
                  </Button>

                  <a href={`tel:${PHONE_NUMBER}`}>
                    <Button size="lg" variant="outline">
                      Call {PHONE_NUMBER}
                    </Button>
                  </a>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden shadow-2xl bg-muted">
                <img
                  src={mainImage}
                  alt={images[0]?.image_alt_image_description || title}
                  className="w-full h-auto object-cover"
                />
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
              {characteristics.map((characteristic) => (
                <Card key={characteristic.label} className="p-6">
                  <h3 className="font-bold mb-3">{characteristic.label}</h3>
                  <p className="text-sm text-muted-foreground">
                    {characteristic.value}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Why Choose {title}?
              </h2>

              <div className="space-y-4">
                {featureList.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {(finishes.length || sizes.length) ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Specifications
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-foreground mb-4">
                      Available Finishes
                    </h3>

                    {finishes.length ? (
                      <ul className="space-y-2 text-muted-foreground">
                        {finishes.map((finish) => (
                          <li key={finish}>• {finish}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">
                        Finish options available on request.
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-foreground mb-4">
                      Available Sizes
                    </h3>

                    {sizes.length ? (
                      <ul className="space-y-2 text-muted-foreground">
                        {sizes.map((size) => (
                          <li key={size} className="flex items-start gap-2">
                            <Ruler className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <span>{size}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">
                        Standard and custom sizes available on request.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Recommended Applications
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {applicationList.map((use) => (
                <Card key={use} className="p-6 hover:shadow-lg transition-shadow">
                  <p className="font-medium">{use}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {images.length > 1 ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                {title} Gallery
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {images.slice(0, 6).map((image) => (
                  <Card key={image.image_id} className="overflow-hidden">
                    <img
                      src={resolveImage(image.image_url)}
                      alt={image.image_alt_image_description || title}
                      className="w-full h-64 object-cover"
                      loading="lazy"
                    />

                    {(image.image_caption || image.image_alt_image_description) ? (
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">
                          {image.image_caption || title}
                        </h3>
                        <p className="text-muted-foreground">
                          {image.image_alt_image_description}
                        </p>
                      </div>
                    ) : null}
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {products.length ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Products in {title}
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link key={product.product_id} to={`/product/${product.slug}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-all h-full">
                      <div className="aspect-square bg-muted">
                        <img
                          src={resolveImage(product.image)}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <CardContent className="p-6">
                        <h3 className="font-bold text-foreground mb-2">
                          {product.name}
                        </h3>

                        <p className="text-sm text-muted-foreground mb-3">
                          {product.category || title}
                        </p>

                        <div className="flex items-center justify-between">
                          <span className="font-bold text-accent">
                            {formatPrice(product.price)}
                          </span>

                          {product.finish ? (
                            <Badge variant="outline">{product.finish}</Badge>
                          ) : null}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {item?.html_long_content ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  More About {title}
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: item.html_long_content }}
                />
              </div>
            </div>
          </section>
        ) : null}

        {faqs.length ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <Card key={faq.faq_id}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <HelpCircle className="h-6 w-6 text-primary flex-shrink-0" />
                          <h3 className="font-bold text-lg">{faq.question}</h3>
                        </div>

                        <div
                          className="text-muted-foreground"
                          dangerouslySetInnerHTML={{ __html: faq.answer_html }}
                        />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <Star className="h-8 w-8 text-accent fill-accent" />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Order {title}?
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Get in touch with our team for pricing, samples, availability, and expert guidance.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={requestQuote}>
                  Request Price Quote
                </Button>

                <Button size="lg" variant="outline" onClick={requestSample}>
                  Contact Sales Team
                </Button>

                <a href={`tel:${PHONE_NUMBER}`}>
                  <Button size="lg" variant="outline">
                    Call {PHONE_NUMBER}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}