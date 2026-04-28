import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BackButton from "@/components/ui/back-button";
import { CheckCircle2, Star, HelpCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const PHONE_NUMBER = "+971506124240";
const WHATSAPP_NUMBER = "971506124240";

type ServiceApiResponse = {
  service?: {
    s_id: number;
    slug: string;
    meta_title: string;
    meta_description?: string | null;
    meta_keywords?: string | null;
    sub_service_heading_1?: string | null;
    sub_service_content_1?: string | null;
    sub_service_heading_2?: string | null;
    sub_service_content_2?: string | null;
    sub_service_heading_3?: string | null;
    sub_service_content_3?: string | null;
    service_process_html?: string | null;
    html_detail_content?: string | null;
    language?: string;
    aggregateRating?: {
      ratingValue?: number | null;
      reviewCount?: number;
    };
  } | null;
  faqs?: Array<{
    id: number;
    question: string;
    answer_html?: string | null;
  }>;
  reviews?: Array<{
    id: number;
    customer_name: string;
    customer_title?: string | null;
    customer_review?: string | null;
    customer_rating: number;
  }>;
  related?: Array<{
    s_id: number;
    slug: string;
    meta_title: string;
    meta_description?: string | null;
  }>;
};

type FeatureCard = {
  title: string;
  description: string;
};

type ProcessStep = {
  title: string;
  description: string;
};

type ServiceDetailTemplateProps = {
  slug: string;
  fallbackTitle: string;
  fallbackDescription: string;
  ctaText: string;
  primaryButtonText: string;
  secondaryButtonText?: string;
  secondaryButtonTo?: string;
  featureTitle: string;
  features: FeatureCard[];
  processTitle: string;
  processSteps: ProcessStep[];
  extraSectionTitle?: string;
  extraItems?: Array<{
    title: string;
    items: string[];
  }>;
};

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

export default function ServiceDetailTemplate({
  slug,
  fallbackTitle,
  fallbackDescription,
  ctaText,
  primaryButtonText,
  secondaryButtonText,
  secondaryButtonTo = "/contact",
  featureTitle,
  features,
  processTitle,
  processSteps,
  extraSectionTitle,
  extraItems,
}: ServiceDetailTemplateProps) {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language?.split("-")[0] || "en";

  const [data, setData] = useState<ServiceApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const service = data?.service || null;
  const faqs = Array.isArray(data?.faqs) ? data?.faqs || [] : [];
  const reviews = Array.isArray(data?.reviews) ? data?.reviews || [] : [];
  const related = Array.isArray(data?.related) ? data?.related || [] : [];

  const title = service?.meta_title || fallbackTitle;
  const description = service?.meta_description || fallbackDescription;

  useEffect(() => {
    let isMounted = true;

    async function loadService() {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/services/detail.php?slug=${encodeURIComponent(slug)}&lang=${lang}`
        );

        if (!response.ok) {
          throw new Error("Failed to load service");
        }

        const json: ServiceApiResponse = await response.json();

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

    loadService();

    return () => {
      isMounted = false;
    };
  }, [slug, lang]);

  const handleWhatsAppQuote = () => {
    const message = `I want a quote for ${title}. Please share details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <BackButton to="/services" label="Back to Services" />

            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                {title}
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                {description}
              </p>

              {service?.aggregateRating?.reviewCount ? (
                <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-8">
                  <Star className="w-5 h-5 fill-accent text-accent" />
                  <span className="font-bold text-foreground">
                    {service.aggregateRating.ratingValue || 5}
                  </span>
                  <span className="text-muted-foreground">
                    ({service.aggregateRating.reviewCount} reviews)
                  </span>
                </div>
              ) : null}

              {loading ? (
                <p className="text-sm text-muted-foreground mb-6">
                  Loading latest service details...
                </p>
              ) : null}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="premium" size="lg" onClick={handleWhatsAppQuote}>
                  {primaryButtonText}
                </Button>

                {secondaryButtonText ? (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate(secondaryButtonTo)}
                  >
                    {secondaryButtonText}
                  </Button>
                ) : (
                  <a href={`tel:${PHONE_NUMBER}`}>
                    <Button variant="outline" size="lg">
                      Call {PHONE_NUMBER}
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              {featureTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {extraSectionTitle && extraItems?.length ? (
          <section className="py-16 md:py-24 bg-accent/5">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                {extraSectionTitle}
              </h2>

              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {extraItems.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-xl font-bold text-foreground mb-4">
                      {group.title}
                    </h3>

                    <ul className="space-y-2 text-muted-foreground">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {(service?.sub_service_heading_1 || service?.sub_service_heading_2 || service?.sub_service_heading_3) ? (
          <section className="py-16 md:py-24 bg-accent/5">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    heading: service?.sub_service_heading_1,
                    content: service?.sub_service_content_1,
                  },
                  {
                    heading: service?.sub_service_heading_2,
                    content: service?.sub_service_content_2,
                  },
                  {
                    heading: service?.sub_service_heading_3,
                    content: service?.sub_service_content_3,
                  },
                ]
                  .filter((section) => section.heading || section.content)
                  .map((section, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-foreground mb-3">
                          {section.heading}
                        </h3>

                        <div
                          className="text-muted-foreground"
                          dangerouslySetInnerHTML={{ __html: section.content || "" }}
                        />
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              {processTitle}
            </h2>

            <div className="max-w-4xl mx-auto space-y-8">
              {processSteps.map((step, index) => (
                <div key={step.title} className="flex gap-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-primary-foreground font-bold">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {service?.service_process_html ? (
          <section className="py-16 md:py-24 bg-accent/5">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                  Service Process
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: service.service_process_html }}
                />
              </div>
            </div>
          </section>
        ) : null}

        {service?.html_detail_content ? (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                  More About {title}
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: service.html_detail_content }}
                />
              </div>
            </div>
          </section>
        ) : null}

        {faqs.length ? (
          <section className="py-16 md:py-24 bg-accent/5">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <Card key={faq.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <HelpCircle className="h-6 w-6 text-primary flex-shrink-0" />
                          <h3 className="font-bold text-lg">{faq.question}</h3>
                        </div>

                        <div
                          className="text-muted-foreground"
                          dangerouslySetInnerHTML={{ __html: faq.answer_html || "" }}
                        />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {reviews.length ? (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Client Reviews
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {reviews.slice(0, 6).map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: review.customer_rating || 5 }).map((_, index) => (
                          <Star key={index} className="w-4 h-4 fill-accent text-accent" />
                        ))}
                      </div>

                      <p className="text-muted-foreground mb-4">
                        {review.customer_review}
                      </p>

                      <p className="font-bold text-foreground">{review.customer_name}</p>
                      {review.customer_title ? (
                        <p className="text-sm text-muted-foreground">{review.customer_title}</p>
                      ) : null}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {related.length ? (
          <section className="py-16 md:py-24 bg-accent/5">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Related Services
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {related.map((item) => (
                  <Link key={item.s_id} to={`/services/${item.slug}`}>
                    <Card className="h-full hover:shadow-[var(--shadow-elegant)] transition-all">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-foreground mb-3">
                          {item.meta_title}
                        </h3>
                        <p className="text-muted-foreground line-clamp-3">
                          {item.meta_description}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-accent/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start?
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {ctaText}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="premium" size="lg" onClick={handleWhatsAppQuote}>
                Get Quote on WhatsApp
              </Button>

              <a href={`tel:${PHONE_NUMBER}`}>
                <Button variant="outline" size="lg">
                  Call {PHONE_NUMBER}
                </Button>
              </a>
            </div>

            {service?.meta_description ? (
              <p className="text-sm text-muted-foreground mt-8">
                {stripHtml(service.meta_description)}
              </p>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}