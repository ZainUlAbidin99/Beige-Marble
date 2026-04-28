import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/ui/back-button";
import {
  Check,
  Droplets,
  Home,
  Star,
  Package,
  HelpCircle,
  Image as ImageIcon,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type ApplicationItem = {
  application_area_id: number;
  value: string;
  slug: string;
  language?: string;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  description_paragraph?: string | null;
  long_content_html?: string | null;
};

type ApplicationImage = {
  image_id: number;
  image_url: string;
  is_featured?: number;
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
  meta_title?: string | null;
  meta_description?: string | null;
  price?: number | null;
  marble_type_id?: number | null;
};

type RelatedApplication = {
  application_area_id: number;
  value: string;
  slug: string;
  meta_title?: string | null;
  meta_description?: string | null;
  featured_image?: string | null;
};

type Pricing = {
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number;
};

type ApplicationDetailResponse = {
  item?: ApplicationItem | null;
  images?: ApplicationImage[];
  faqs?: ApplicationFaq[];
  products?: ApplicationProduct[];
  related?: RelatedApplication[];
  pricing?: Pricing;
};

type Benefit = {
  title: string;
  description: string;
};

type RecommendedType = {
  name: string;
  origin: string;
  reason: string;
  slug: string;
};

type ProcessStep = {
  step: string;
  title: string;
  desc: string;
};

type GalleryItem = {
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
};

type DesignStyle = {
  style: string;
  desc: string;
};

type InfoCard = {
  title: string;
  items: string[];
};

type IconType = "bathroom" | "flooring" | "kitchen";

type ApplicationDetailTemplateProps = {
  slug: string;
  badge: string;
  fallbackTitle: string;
  fallbackIntro: string;
  heroImage: string;
  heroAlt: string;
  iconType: IconType;

  benefitsTitle: string;
  benefits: Benefit[];

  recommendedTitle: string;
  recommendedTypes: RecommendedType[];

  featuresTitle: string;
  features: string[];

  processTitle?: string;
  processSteps?: ProcessStep[];

  infoCardsTitle?: string;
  infoCards?: InfoCard[];

  designStylesTitle?: string;
  designStyles?: DesignStyle[];

  spacesTitle?: string;
  spaces?: string[];

  galleryTitle: string;
  galleryItems: GalleryItem[];

  ctaTitle: string;
  ctaText: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryCtaTo?: string;
};

function resolveImage(url?: string | null, fallback?: string) {
  if (!url) return fallback || "";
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

function formatPriceRange(pricing?: Pricing) {
  const low = pricing?.low_price;
  const high = pricing?.high_price;

  if (low && high && low !== high) {
    return `AED ${Number(low).toLocaleString("en-AE")} - AED ${Number(high).toLocaleString("en-AE")}`;
  }

  if (low || high) {
    return `From AED ${Number(low || high).toLocaleString("en-AE")}`;
  }

  return "Request Quote";
}

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

function getIcon(iconType: IconType) {
  if (iconType === "bathroom") return Droplets;
  if (iconType === "flooring") return Home;
  return Star;
}

export default function ApplicationDetailTemplate({
  slug,
  badge,
  fallbackTitle,
  fallbackIntro,
  heroImage,
  heroAlt,
  iconType,
  benefitsTitle,
  benefits,
  recommendedTitle,
  recommendedTypes,
  featuresTitle,
  features,
  processTitle,
  processSteps,
  infoCardsTitle,
  infoCards,
  designStylesTitle,
  designStyles,
  spacesTitle,
  spaces,
  galleryTitle,
  galleryItems,
  ctaTitle,
  ctaText,
  primaryCta,
  secondaryCta,
  secondaryCtaTo = "/types",
}: ApplicationDetailTemplateProps) {
  const navigate = useNavigate();
  const Icon = getIcon(iconType);

  const [data, setData] = useState<ApplicationDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadApplication() {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/application/detail.php?slug=${encodeURIComponent(slug)}&lang=en`
        );

        if (!response.ok) {
          throw new Error("Application not found");
        }

        const json: ApplicationDetailResponse = await response.json();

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

    loadApplication();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const item = data?.item || null;
  const images = Array.isArray(data?.images) ? data?.images || [] : [];
  const faqs = Array.isArray(data?.faqs) ? data?.faqs || [] : [];
  const products = Array.isArray(data?.products) ? data?.products || [] : [];
  const related = Array.isArray(data?.related) ? data?.related || [] : [];

  const featuredImage = useMemo(() => {
    const featured = images.find((image) => Number(image.is_featured) === 1) || images[0];
    return resolveImage(featured?.image_url, heroImage);
  }, [images, heroImage]);

  const pageTitle = item?.meta_title || item?.value || fallbackTitle;
  const pageIntro = item?.description_paragraph || item?.meta_description || fallbackIntro;

  const dbGalleryItems: GalleryItem[] = images.map((image, index) => ({
    image: resolveImage(image.image_url, galleryItems[index % galleryItems.length]?.image || heroImage),
    alt: `${pageTitle} image ${index + 1}`,
    title: index === 0 ? pageTitle : `${pageTitle} Inspiration`,
    subtitle: Number(image.is_featured) === 1 ? "Featured application image" : "Application gallery image",
  }));

  const finalGalleryItems = dbGalleryItems.length ? dbGalleryItems : galleryItems;

  const handleQuoteClick = () => {
    const message = `I want a quote for ${pageTitle}. Please share pricing and availability.`;
    window.open(`https://wa.me/971506124240?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        <section className="relative py-12 md:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton to="/" label="Back to Home" />

            <div className="max-w-4xl mx-auto text-center mb-12">
              <Badge className="mb-6" variant="outline">
                {badge}
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                {pageTitle}
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground">
                {pageIntro}
              </p>

              {data?.pricing && (data.pricing.low_price || data.pricing.high_price || data.pricing.offer_count) ? (
                <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-accent/10 px-5 py-3 text-sm">
                  <span className="font-semibold text-foreground">
                    Price Range: {formatPriceRange(data.pricing)}
                  </span>
                  {typeof data.pricing.offer_count === "number" ? (
                    <span className="text-muted-foreground">
                      {data.pricing.offer_count} related product{data.pricing.offer_count === 1 ? "" : "s"}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
              <img
                src={featuredImage}
                alt={heroAlt}
                className="w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              {benefitsTitle}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-3 mb-3">
                    <Icon className="h-6 w-6 text-primary flex-shrink-0" />
                    <h3 className="font-bold text-lg">{benefit.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              {recommendedTitle}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {recommendedTypes.map((type) => (
                <Link key={type.name} to={`/types/${type.slug}`}>
                  <Card className="p-6 hover:shadow-lg transition-all hover:-translate-y-1 h-full">
                    <h3 className="font-bold text-xl mb-2">{type.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">📍 {type.origin}</p>
                    <p className="text-sm mb-4">{type.reason}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {products.length ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                  Related Products from Our Database
                </h2>
                <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                  These products are connected to this application in your MySQL database.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.slice(0, 6).map((product) => (
                    <Card key={product.product_id} className="p-6 hover:shadow-lg transition-all h-full">
                      <div className="flex items-start gap-3 mb-4">
                        <Package className="h-6 w-6 text-primary flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-xl">{product.name}</h3>
                          {product.meta_description ? (
                            <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                              {product.meta_description}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 mt-6">
                        <span className="font-bold text-accent">{formatPrice(product.price)}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/product/${product.slug}`)}
                        >
                          View Product
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                {featuresTitle}
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {infoCardsTitle && infoCards?.length ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                  {infoCardsTitle}
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  {infoCards.map((card) => (
                    <Card key={card.title} className="p-8">
                      <h3 className="text-2xl font-bold mb-6">{card.title}</h3>
                      <div className="space-y-3">
                        {card.items.map((item) => (
                          <div key={item} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {processTitle && processSteps?.length ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                {processTitle}
              </h2>

              <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {processSteps.map((item) => (
                  <Card key={item.step} className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {designStylesTitle && designStyles?.length ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                {designStylesTitle}
              </h2>

              <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {designStyles.map((item) => (
                  <Card key={item.style} className="p-6">
                    <h3 className="font-bold text-lg mb-2">{item.style}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {spacesTitle && spaces?.length ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                {spacesTitle}
              </h2>

              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {spaces.map((area) => (
                  <Card key={area} className="p-4 text-center hover:shadow-lg transition-shadow">
                    <p className="font-medium">{area}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {item?.long_content_html ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  More About {item.value || fallbackTitle}
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: item.long_content_html }}
                />
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              {galleryTitle}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {finalGalleryItems.slice(0, 6).map((galleryItem, index) => (
                <div key={`${galleryItem.title}-${index}`} className="relative rounded-xl overflow-hidden group">
                  <img
                    src={galleryItem.image}
                    alt={galleryItem.alt}
                    className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <div>
                      <h3 className="text-white font-semibold text-xl mb-1">
                        {galleryItem.title}
                      </h3>
                      {galleryItem.subtitle ? (
                        <p className="text-white/80 text-sm">{galleryItem.subtitle}</p>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {loading ? (
              <p className="text-center text-sm text-muted-foreground mt-6">
                Loading latest application data...
              </p>
            ) : null}
          </div>
        </section>

        {faqs.length ? (
          <section className="py-12 md:py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <Card key={faq.faq_id} className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <HelpCircle className="h-6 w-6 text-primary flex-shrink-0" />
                        <h3 className="font-bold text-lg">{faq.question}</h3>
                      </div>
                      <div
                        className="text-muted-foreground leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: faq.answer_html }}
                      />
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {related.length ? (
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Related Applications
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {related.map((app) => (
                  <Link key={app.application_area_id} to={`/applications/${app.slug}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-all h-full">
                      <div className="h-48 bg-muted flex items-center justify-center overflow-hidden">
                        {app.featured_image ? (
                          <img
                            src={resolveImage(app.featured_image)}
                            alt={app.value}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <ImageIcon className="h-10 w-10 text-muted-foreground" />
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="font-bold text-xl mb-2">{app.value}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {app.meta_description || "Explore this beige marble application."}
                        </p>
                      </div>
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
                {ctaTitle}
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                {ctaText}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={handleQuoteClick}>
                  {primaryCta}
                </Button>

                <Button size="lg" variant="outline" onClick={() => navigate(secondaryCtaTo)}>
                  {secondaryCta}
                </Button>
              </div>

              {item?.meta_description && item.meta_description !== pageIntro ? (
                <p className="text-sm text-muted-foreground mt-8">
                  {stripHtml(item.meta_description)}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}