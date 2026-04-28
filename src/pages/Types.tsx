import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type MarbleTypeItem = {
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
  image_url?: string | null;
  image_alt_image_description?: string | null;
  image_caption?: string | null;
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number;
};

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

function resolveImage(url?: string | null) {
  if (!url) return "/placeholder.svg";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) {
    return url;
  }
  return `${API_BASE}/${url.replace(/^\/+/, "")}`;
}

export default function Types() {
  const { t, i18n } = useTranslation();

  const [items, setItems] = useState<MarbleTypeItem[]>([]);
  const [selectedOrigin, setSelectedOrigin] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const lang = i18n.language?.split("-")[0] || "en";

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  useEffect(() => {
    let isMounted = true;

    async function loadTypes() {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/types/list.php?lang=${encodeURIComponent(lang)}&limit=60`
        );

        if (!response.ok) {
          throw new Error("Failed to load marble types");
        }

        const data: { items?: MarbleTypeItem[] } = await response.json();

        if (isMounted) {
          setItems(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (isMounted) {
          setItems([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadTypes();

    return () => {
      isMounted = false;
    };
  }, [lang]);

  const origins = useMemo(() => {
    return Array.from(
      new Set(
        items
          .map((item) => item.origin || "Unknown")
          .filter((origin) => origin.trim() !== "")
      )
    ).sort();
  }, [items]);

  const filteredTypes =
    selectedOrigin === "all"
      ? items
      : items.filter((item) => (item.origin || "Unknown") === selectedOrigin);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        <section className="relative py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-6" variant="outline">
                {t("types.premiumCollection")}
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                {t("types.title")}
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                {t("types.subtitle")}
              </p>

              {loading ? (
                <p className="text-sm text-muted-foreground mt-4">
                  Loading latest marble types...
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="py-8 bg-muted/30 sticky top-0 z-10 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                onClick={() => setSelectedOrigin("all")}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedOrigin === "all"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-background hover:bg-accent"
                }`}
              >
                {t("types.allTypes")} ({items.length})
              </button>

              {origins.map((origin) => {
                const count = items.filter(
                  (item) => (item.origin || "Unknown") === origin
                ).length;

                return (
                  <button
                    key={origin}
                    type="button"
                    onClick={() => setSelectedOrigin(origin)}
                    className={`px-4 py-2 rounded-full transition-all ${
                      selectedOrigin === origin
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-background hover:bg-accent"
                    }`}
                  >
                    {origin} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {!loading && filteredTypes.length === 0 ? (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  No marble types found
                </h2>
                <p className="text-muted-foreground">
                  Please check your database records or selected language.
                </p>
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredTypes.map((type) => {
                const finishes = stripHtml(type.available_finished_html)
                  .split(/[,|•\n]/)
                  .map((item) => item.trim())
                  .filter(Boolean)
                  .slice(0, 3);

                return (
                  <Link
                    key={type.marble_type_id}
                    to={getLocalizedPath(`/types/${type.slug}`)}
                  >
                    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group h-full">
                      <div className="relative h-64 overflow-hidden bg-muted">
                        <img
                          src={resolveImage(type.image_url)}
                          alt={
                            type.image_alt_image_description ||
                            type.value ||
                            "Beige marble type"
                          }
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />

                        <div className="absolute top-4 right-4">
                          <Badge variant="secondary" className="backdrop-blur-sm">
                            {(type.origin || "Marble").split(" ")[0]}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                          {type.value}
                        </h3>

                        <p className="text-sm text-muted-foreground mb-3">
                          📍 {type.origin || "Origin available on request"}
                        </p>

                        <p className="text-sm mb-4 line-clamp-2 text-muted-foreground">
                          {type.meta_description ||
                            `${type.value} is a premium beige marble option suitable for luxury interior and exterior applications.`}
                        </p>

                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <span className="text-xs font-semibold text-muted-foreground min-w-20">
                              {t("types.color")}
                            </span>
                            <span className="text-xs">
                              {type.color_tone || "Beige / Natural stone tone"}
                            </span>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="text-xs font-semibold text-muted-foreground min-w-20">
                              {t("types.veining")}
                            </span>
                            <span className="text-xs">
                              {type.veining || "Natural marble veining"}
                            </span>
                          </div>

                          {type.low_price || type.high_price ? (
                            <div className="flex items-start gap-2">
                              <span className="text-xs font-semibold text-muted-foreground min-w-20">
                                Price
                              </span>
                              <span className="text-xs text-accent font-semibold">
                                {type.low_price && type.high_price
                                  ? `AED ${type.low_price} - AED ${type.high_price}`
                                  : `From AED ${type.low_price || type.high_price}`}
                              </span>
                            </div>
                          ) : null}
                        </div>

                        {finishes.length ? (
                          <div className="mt-4 pt-4 border-t">
                            <div className="flex flex-wrap gap-2">
                              {finishes.map((finish) => (
                                <Badge key={finish} variant="outline" className="text-xs">
                                  {finish}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t("types.needHelp")}
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                {t("types.needHelpDesc")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to={getLocalizedPath("/contact")}>
                  <button className="w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                    {t("types.contactExperts")}
                  </button>
                </Link>

                <Link to={getLocalizedPath("/products")}>
                  <button className="w-full sm:w-auto px-8 py-3 bg-background border border-input rounded-lg hover:bg-accent transition-colors font-semibold">
                    {t("types.browseAllProducts")}
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}