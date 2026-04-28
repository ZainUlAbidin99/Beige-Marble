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
import { CheckCircle2, MessageSquare, Phone, Star, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const WHATSAPP_NUMBER = "971506124240";
const PHONE_NUMBER = "+971506124240";

type ServiceItem = {
  s_id: number;
  slug: string;
  meta_title: string;
  meta_description: string | null;
  meta_keywords: string | null;
  sub_service_heading_1: string | null;
  sub_service_content_1: string | null;
  sub_service_heading_2: string | null;
  sub_service_content_2: string | null;
  sub_service_heading_3: string | null;
  sub_service_content_3: string | null;
  service_process_html: string | null;
  html_detail_content: string | null;
  language: string;
  aggregateRating?: {
    ratingValue: number | null;
    reviewCount: number;
  };
};

type ServiceFaq = {
  id: number;
  question: string;
  answer_html: string | null;
};

type ServiceReview = {
  id: number;
  customer_name: string;
  customer_title: string | null;
  customer_review: string | null;
  customer_rating: number;
};

type RelatedService = {
  s_id: number;
  slug: string;
  meta_title: string;
  meta_description: string | null;
};

type ApiResponse = {
  service: ServiceItem;
  faqs: ServiceFaq[];
  reviews: ServiceReview[];
  related: RelatedService[];
};

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const lang = i18n.language?.split("-")[0] || "en";

  const [service, setService] = useState<ServiceItem | null>(null);
  const [faqs, setFaqs] = useState<ServiceFaq[]>([]);
  const [reviews, setReviews] = useState<ServiceReview[]>([]);
  const [related, setRelated] = useState<RelatedService[]>([]);
  const [loading, setLoading] = useState(true);

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  useEffect(() => {
    let isMounted = true;

    async function loadService() {
      if (!slug) return;

      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/services/detail.php?slug=${encodeURIComponent(slug)}&lang=${encodeURIComponent(lang)}`
        );

        if (!response.ok) {
          throw new Error("Failed to load service");
        }

        const data: ApiResponse | null = await response.json();

        if (isMounted) {
          setService(data?.service || null);
          setFaqs(Array.isArray(data?.faqs) ? data.faqs : []);
          setReviews(Array.isArray(data?.reviews) ? data.reviews : []);
          setRelated(Array.isArray(data?.related) ? data.related : []);
        }
      } catch {
        if (isMounted) {
          setService(null);
          setFaqs([]);
          setReviews([]);
          setRelated([]);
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

  const serviceTitle = service?.meta_title || "Marble Service";

  const serviceDescription =
    service?.meta_description ||
    stripHtml(service?.html_detail_content) ||
    "Professional beige marble services including supply, fabrication, delivery, consultation and installation.";

  const subServices = useMemo(() => {
    if (!service) return [];

    return [
      {
        heading: service.sub_service_heading_1,
        content: service.sub_service_content_1,
      },
      {
        heading: service.sub_service_heading_2,
        content: service.sub_service_content_2,
      },
      {
        heading: service.sub_service_heading_3,
        content: service.sub_service_content_3,
      },
    ].filter((item) => item.heading || item.content);
  }, [service]);

  const requestQuote = () => {
    const name = service?.meta_title || "service";
    const message = `I want to know more about ${name}. Please share pricing, availability and process.\n\nPage Link: ${window.location.href}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Wrench className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h1 className="text-2xl font-bold mb-2">Loading Service...</h1>
            <p className="text-muted-foreground">Fetching latest service data from database.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
            <p className="text-muted-foreground mb-6">
              This service page is not available or the slug is incorrect.
            </p>
            <Button onClick={() => navigate(getLocalizedPath("/services"))}>
              Back to Services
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
        title={serviceTitle}
        description={serviceDescription}
        keywords={service.meta_keywords || `${serviceTitle}, beige marble services`}
      />

      <Navbar />

      <main className="flex-1">
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <BackButton to={getLocalizedPath("/services")} label="Back to Services" />

            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-6" variant="outline">
                Professional Marble Service
              </Badge>

              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                {serviceTitle}
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                {serviceDescription}
              </p>

              {service.aggregateRating?.reviewCount ? (
                <div className="flex justify-center items-center gap-2 mb-8">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="font-bold">
                    {service.aggregateRating.ratingValue || 5}
                  </span>
                  <span className="text-muted-foreground">
                    / 5 from {service.aggregateRating.reviewCount} reviews
                  </span>
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="premium" size="lg" onClick={requestQuote}>
                  Get Free Quote
                </Button>

                <a href={`tel:${PHONE_NUMBER}`}>
                  <Button variant="outline" size="lg">
                    <Phone className="mr-2 h-5 w-5" />
                    Call {PHONE_NUMBER}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {subServices.length > 0 ? (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                What We Offer
              </h2>

              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {subServices.map((subService, index) => (
                  <Card key={index} className="hover:shadow-[var(--shadow-elegant)] transition-all">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-7 h-7 text-primary" />
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        {subService.heading || `Service ${index + 1}`}
                      </h3>

                      {subService.content ? (
                        <div
                          className="prose prose-stone max-w-none text-muted-foreground"
                          dangerouslySetInnerHTML={{
                            __html: subService.content,
                          }}
                        />
                      ) : null}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {service.html_detail_content ? (
          <section className="py-16 md:py-24 bg-accent/5">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                  Service Details
                </h2>

                <div
                  className="prose prose-stone max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: service.html_detail_content }}
                />
              </div>
            </div>
          </section>
        ) : null}

        {service.service_process_html ? (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                  Our Process
                </h2>

                <Card>
                  <CardContent className="p-8">
                    <div
                      className="prose prose-stone max-w-none text-muted-foreground"
                      dangerouslySetInnerHTML={{ __html: service.service_process_html }}
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-accent/5">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Why Choose This Service?
            </h2>

            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
              {[
                "Experienced marble specialists",
                "Premium beige marble material support",
                "Professional project guidance",
                "Reliable UAE-wide service",
                "Transparent pricing and consultation",
                "End-to-end support from selection to completion",
              ].map((feature) => (
                <div key={feature} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {feature}
                    </h3>
                    <p className="text-muted-foreground">
                      Our team helps you complete your project with quality materials and professional service.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {reviews.length > 0 ? (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Client Reviews
              </h2>

              <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex mb-4">
                        {[...Array(Math.max(0, Math.min(5, review.customer_rating)))].map(
                          (_, index) => (
                            <Star
                              key={index}
                              className="w-5 h-5 fill-primary text-primary"
                            />
                          )
                        )}
                      </div>

                      <p className="text-muted-foreground mb-4">
                        {review.customer_review || "Great service and professional support."}
                      </p>

                      <div className="border-t pt-4">
                        <p className="font-bold text-foreground">
                          {review.customer_name}
                        </p>

                        {review.customer_title ? (
                          <p className="text-sm text-muted-foreground">
                            {review.customer_title}
                          </p>
                        ) : null}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {faqs.length > 0 ? (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">
                  Frequently Asked Questions
                </h2>

                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={`faq-${faq.id}`}
                      className="bg-card rounded-lg px-6 border border-border"
                    >
                      <AccordionTrigger className="text-left font-semibold">
                        {faq.question}
                      </AccordionTrigger>

                      <AccordionContent>
                        <div
                          className="text-muted-foreground leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: faq.answer_html || "",
                          }}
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
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Related Services
              </h2>

              <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {related.map((relatedService) => (
                  <Link
                    key={relatedService.s_id}
                    to={getLocalizedPath(`/services/${relatedService.slug}`)}
                  >
                    <Card className="h-full hover:shadow-[var(--shadow-elegant)] transition-all">
                      <CardContent className="p-8">
                        <MessageSquare className="w-10 h-10 text-primary mb-4" />

                        <h3 className="text-xl font-bold mb-3">
                          {relatedService.meta_title}
                        </h3>

                        <p className="text-muted-foreground line-clamp-3">
                          {relatedService.meta_description ||
                            "Explore another professional marble service."}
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
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start?
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and quote.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="premium" size="lg" onClick={requestQuote}>
                Get Free Quote
              </Button>

              <Link to={getLocalizedPath("/contact")}>
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}