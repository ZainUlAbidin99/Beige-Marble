import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  CheckCircle2,
  MessageSquare,
  Package,
  Ruler,
  Sparkles,
  Star,
} from "lucide-react";
import ProductFAQ, { ProductFaqItem } from "@/components/products/ProductFAQ";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const PHONE_NUMBER = "+971506124240";
const WHATSAPP_NUMBER = "971506124240";

type ProductImage = {
  id: number;
  image_url: string;
  featured: number;
};

type ProductApplication = {
  id: number;
  name: string;
};

type ProductReview = {
  id: number;
  customer_name: string;
  rating: number;
  title: string;
  review: string;
};

type RelatedProduct = {
  id: number;
  slug: string;
  name: string;
  price: number | null;
  image: string | null;
  category: string | null;
  finish: string | null;
  marble_type: string | null;
};

type ProductDetailData = {
  id: number;
  name: string;
  slug: string;
  price: number | null;
  category: string | null;
  finish: string | null;
  marble_type: string | null;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  product_features: string | null;
  long_description: string | null;
  installation_guide: string | null;
  shipping_and_return: string | null;
  images: ProductImage[];
  applications: ProductApplication[];
  reviews: ProductReview[];
  related: RelatedProduct[];
};

function resolveImage(url?: string | null) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) {
    return url;
  }
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

function formatPrice(price?: number | null) {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Request Quote";
  }

  return `AED ${Number(price).toLocaleString("en-AE")}`;
}

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

function splitHtmlToFeatures(html?: string | null) {
  const text = stripHtml(html);

  if (!text) return [];

  return text
    .split(/[,|•\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t, i18n } = useTranslation();

  const lang = i18n.language?.split("-")[0] || "en";

  const [product, setProduct] = useState<ProductDetailData | null>(null);
  const [faqs, setFaqs] = useState<ProductFaqItem[]>([]);
  const [loading, setLoading] = useState(true);

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
      if (!id) return;

      try {
        setLoading(true);

        const isNumeric = /^\d+$/.test(id);
        const params = new URLSearchParams();
        params.set("lang", lang);

        if (isNumeric) {
          params.set("id", id);
        } else {
          params.set("slug", id);
        }

        const response = await fetch(`${API_BASE}/api/product/detail.php?${params}`);

        if (!response.ok) {
          throw new Error("Failed to load product");
        }

        const data = await response.json();

        if (isMounted) {
          if (!data || data.error) {
            setProduct(null);
          } else {
            setProduct(data);
          }
        }
      } catch {
        if (isMounted) {
          setProduct(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id, lang]);

  useEffect(() => {
    let isMounted = true;

    async function loadFaqs() {
      if (!product?.slug) return;

      try {
        const response = await fetch(
          `${API_BASE}/api/product/faqs.php?slug=${encodeURIComponent(product.slug)}&limit=100`
        );

        if (!response.ok) {
          throw new Error("Failed to load faqs");
        }

        const data = await response.json();

        if (isMounted) {
          setFaqs(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (isMounted) {
          setFaqs([]);
        }
      }
    }

    loadFaqs();

    return () => {
      isMounted = false;
    };
  }, [product?.slug]);

  const images = Array.isArray(product?.images) ? product?.images || [] : [];
  const reviews = Array.isArray(product?.reviews) ? product?.reviews || [] : [];
  const applications = Array.isArray(product?.applications)
    ? product?.applications || []
    : [];
  const relatedProducts = Array.isArray(product?.related) ? product?.related || [] : [];

  const mainImage = images[0]?.image_url ? resolveImage(images[0].image_url) : "";

  const productFeatures = useMemo(() => {
    const parsed = splitHtmlToFeatures(product?.product_features);

    if (parsed.length) return parsed;

    return [
      "Premium quality beige marble from direct quarry sourcing",
      "Custom sizing and finishing options available",
      "Durable and elegant solution for residential and commercial spaces",
      "Professional installation support available across UAE",
    ];
  }, [product?.product_features]);

  const handleRequestQuote = () => {
    if (!product) return;

    const message = `I want to book ${product.name}. Please share price, availability, finishes, and delivery details.\n\nProduct Link: ${window.location.href}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleOrderSample = () => {
    if (!product) return;

    const message = `I want to order a sample of ${product.name}.\n\nProduct Link: ${window.location.href}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();

    toast({
      title: "Review Submitted!",
      description: "Thank you for your feedback. Your review will be published shortly.",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Loading Product...
            </h1>
            <p className="text-muted-foreground">
              Fetching latest product data from database.
            </p>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Product Not Found
            </h1>

            <Button onClick={() => navigate(getLocalizedPath("/products"))}>
              Back to Products
            </Button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-8 bg-secondary/20">
          <div className="container mx-auto px-4">
            <Button
              variant="ghost"
              onClick={() => navigate(getLocalizedPath("/products"))}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("product.backToProducts")}
            </Button>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="aspect-square bg-gradient-to-br from-secondary/30 to-accent/20 rounded-lg flex items-center justify-center overflow-hidden">
                  {mainImage ? (
                    <img
                      src={mainImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Package className="w-24 h-24 text-muted-foreground/30" />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {images.slice(1, 4).map((image) => (
                    <div
                      key={image.id}
                      className="aspect-square bg-secondary/20 rounded-lg flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={resolveImage(image.image_url)}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}

                  {images.length <= 1
                    ? [1, 2, 3].map((placeholder) => (
                        <div
                          key={placeholder}
                          className="aspect-square bg-secondary/20 rounded-lg flex items-center justify-center"
                        >
                          <Package className="w-8 h-8 text-muted-foreground/30" />
                        </div>
                      ))
                    : null}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  {product.category ? (
                    <Badge className="mb-3">{product.category}</Badge>
                  ) : null}

                  <h1 className="text-4xl font-bold text-foreground mb-4">
                    {product.name}
                  </h1>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-5 h-5 fill-primary text-primary"
                        />
                      ))}
                    </div>

                    <span className="text-sm text-muted-foreground">
                      ({reviews.length} reviews)
                    </span>
                  </div>

                  <p className="text-lg text-muted-foreground">
                    {product.meta_description ||
                      stripHtml(product.long_description) ||
                      "Premium beige marble product available for luxury residential and commercial projects."}
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Ruler className="w-4 h-4" />
                          {t("product.availableSizes")}
                        </h3>
                        <p className="text-muted-foreground">
                          Custom sizes available on request
                        </p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          {t("product.finishesAvailable")}
                        </h3>

                        <div className="flex flex-wrap gap-2">
                          {product.finish ? (
                            <Badge variant="secondary">{product.finish}</Badge>
                          ) : (
                            <Badge variant="secondary">
                              Finish available on request
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          {t("product.applications")}
                        </h3>

                        <div className="flex flex-wrap gap-2">
                          {applications.length ? (
                            applications.map((application) => (
                              <Badge key={application.id} variant="outline">
                                {application.name}
                              </Badge>
                            ))
                          ) : (
                            <Badge variant="outline">
                              Residential & Commercial
                            </Badge>
                          )}
                        </div>
                      </div>

                      {product.marble_type ? (
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">
                            Marble Type
                          </h3>
                          <Badge variant="outline">{product.marble_type}</Badge>
                        </div>
                      ) : null}

                      <div className="pt-4">
                        <span className="text-3xl font-bold text-accent">
                          {formatPrice(product.price)}
                        </span>
                        {product.price ? (
                          <span className="text-muted-foreground ml-2">
                            {t("product.perUnit")}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex flex-col md:flex-row gap-4">
                  <Button
                    variant="premium"
                    size="lg"
                    className="flex-1"
                    onClick={handleRequestQuote}
                  >
                    {t("product.requestQuote")}
                  </Button>

                  <Button
                    variant="secondary"
                    size="lg"
                    className="flex-1"
                    onClick={handleOrderSample}
                  >
                    {t("product.orderSample")}
                  </Button>

                  <a href={`tel:${PHONE_NUMBER}`} className="flex-1">
                    <Button variant="outline" size="lg" className="w-full">
                      Call Now
                    </Button>
                  </a>
                </div>

                <Card className="bg-accent/5 border-accent/20">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-3">
                      {t("product.features")}
                    </h3>

                    <ul className="space-y-2 text-muted-foreground">
                      {productFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-accent/5">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="description" className="max-w-6xl mx-auto">
              <TabsList className="w-full">
                <TabsTrigger value="description">
                  {t("product.description")}
                </TabsTrigger>
                <TabsTrigger value="specifications">
                  {t("product.specifications")}
                </TabsTrigger>
                <TabsTrigger value="installation">
                  {t("product.installation")}
                </TabsTrigger>
                <TabsTrigger value="shipping">{t("product.shipping")}</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-4">
                      Product Description
                    </h3>

                    {product.long_description ? (
                      <div
                        className="prose prose-stone max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: product.long_description,
                        }}
                      />
                    ) : (
                      <>
                        <p className="text-muted-foreground mb-4">
                          {product.meta_description ||
                            `${product.name} is sourced from premium marble selections and chosen for its natural beauty, durability, and elegant beige tone.`}
                        </p>

                        <p className="text-muted-foreground">
                          Perfect for residential and commercial applications,
                          this marble combines durability with elegance, making it
                          ideal for sophisticated and long-lasting spaces.
                        </p>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-4">
                      Technical Specifications
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border-b pb-3">
                        <p className="font-semibold text-foreground">
                          Material Type
                        </p>
                        <p className="text-muted-foreground">
                          {product.marble_type || "Natural Beige Marble"}
                        </p>
                      </div>

                      <div className="border-b pb-3">
                        <p className="font-semibold text-foreground">Category</p>
                        <p className="text-muted-foreground">
                          {product.category || "Marble Product"}
                        </p>
                      </div>

                      <div className="border-b pb-3">
                        <p className="font-semibold text-foreground">Finish</p>
                        <p className="text-muted-foreground">
                          {product.finish || "Available on request"}
                        </p>
                      </div>

                      <div className="border-b pb-3">
                        <p className="font-semibold text-foreground">
                          Thickness Options
                        </p>
                        <p className="text-muted-foreground">
                          15mm, 20mm, 30mm and custom options available
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="installation" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-4">
                      Installation Guide
                    </h3>

                    {product.installation_guide ? (
                      <div
                        className="prose prose-stone max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: product.installation_guide,
                        }}
                      />
                    ) : (
                      <>
                        <p className="text-muted-foreground mb-4">
                          Professional installation is recommended for optimal
                          results. Our team can handle cutting, fitting, and
                          finishing to ensure a seamless integration with your
                          space.
                        </p>

                        <p className="text-muted-foreground">
                          Our installation team uses precision tools and
                          techniques to ensure alignment, sealing, and a flawless
                          finish.
                        </p>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shipping" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-6">
                      Shipping & Returns Policy
                    </h3>

                    {product.shipping_and_return ? (
                      <div
                        className="prose prose-stone max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: product.shipping_and_return,
                        }}
                      />
                    ) : (
                      <>
                        <p className="text-muted-foreground mb-4">
                          We provide secure delivery across UAE. Larger marble
                          products are packed carefully to prevent damage during
                          transportation.
                        </p>

                        <p className="text-muted-foreground">
                          For custom-cut marble, return terms may vary based on
                          project requirements. Contact our team for exact
                          shipping and return details.
                        </p>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-8">
                {t("product.reviews")}
              </h2>

              {reviews.length ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                  {reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-foreground">
                            {review.customer_name}
                          </h4>

                          <div className="flex">
                            {[...Array(Math.max(0, Math.min(5, review.rating)))].map(
                              (_, index) => (
                                <Star
                                  key={index}
                                  className="w-4 h-4 fill-primary text-primary"
                                />
                              )
                            )}
                          </div>
                        </div>

                        {review.title ? (
                          <p className="font-medium text-foreground mb-1">
                            {review.title}
                          </p>
                        ) : null}

                        <p className="text-muted-foreground">{review.review}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="mb-12">
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">
                      No reviews yet. Be the first to ask about this product.
                    </p>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Ask About This Product
                  </h3>

                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <p className="text-muted-foreground">
                      For product reviews, samples, or project questions, contact
                      us directly on WhatsApp or phone.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        type="button"
                        variant="premium"
                        onClick={handleRequestQuote}
                      >
                        WhatsApp Product Inquiry
                      </Button>

                      <a href={`tel:${PHONE_NUMBER}`}>
                        <Button type="button" variant="outline">
                          Call {PHONE_NUMBER}
                        </Button>
                      </a>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <ProductFAQ
          productName={product.name}
          slug={product.slug}
          initialFaqs={faqs}
        />

        {relatedProducts.length > 0 ? (
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
                {t("product.relatedProducts")}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {relatedProducts.map((relatedProduct) => (
                  <Card
                    key={relatedProduct.id}
                    className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300 cursor-pointer"
                    onClick={() =>
                      navigate(getLocalizedPath(`/product/${relatedProduct.slug}`))
                    }
                  >
                    <CardContent className="p-6">
                      <div className="aspect-square bg-gradient-to-br from-secondary/30 to-accent/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                        {relatedProduct.image ? (
                          <img
                            src={resolveImage(relatedProduct.image)}
                            alt={relatedProduct.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="w-12 h-12 text-muted-foreground/30" />
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-foreground mb-2">
                        {relatedProduct.name}
                      </h3>

                      {relatedProduct.marble_type ? (
                        <Badge variant="secondary" className="mb-2">
                          {relatedProduct.marble_type}
                        </Badge>
                      ) : null}

                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {relatedProduct.category || "Premium marble product"}
                      </p>

                      <div className="mb-4">
                        <span className="text-lg font-bold text-accent">
                          {formatPrice(relatedProduct.price)}
                        </span>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(getLocalizedPath(`/product/${relatedProduct.slug}`));
                        }}
                      >
                        {t("product.viewDetails")}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 bg-accent/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Need More Information?
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our team is ready to help you choose the perfect marble solution for
              your project.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="premium"
                size="lg"
                onClick={() => navigate(getLocalizedPath("/contact"))}
              >
                Contact Our Experts
              </Button>

              <a href={`tel:${PHONE_NUMBER}`}>
                <Button variant="outline" size="lg">
                  Call {PHONE_NUMBER}
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}