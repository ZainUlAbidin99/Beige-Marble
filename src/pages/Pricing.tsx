import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LanguageSEO from "@/components/seo/LanguageSEO";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type MarbleTypeApiItem = {
  marble_type_id: number;
  value: string;
  slug: string;
  origin?: string | null;
  color_tone?: string | null;
  veining?: string | null;
  durability?: string | null;
  available_finished_html?: string | null;
  available_sizes_html?: string | null;
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number;
};

type PricingRow = {
  type: string;
  origin: string;
  finish: string;
  thickness15: string;
  thickness20: string;
  thickness30: string;
  slug?: string;
};

const fallbackPricingRows: PricingRow[] = [
  {
    type: "Omani Beige",
    origin: "Oman",
    finish: "All",
    thickness15: "$45-55",
    thickness20: "$55-65",
    thickness30: "$75-85",
    slug: "omani-beige",
  },
  {
    type: "Burdur Beige",
    origin: "Turkey",
    finish: "Polished, Natural",
    thickness15: "$35-45",
    thickness20: "$45-55",
    thickness30: "$65-75",
    slug: "burdur-beige",
  },
  {
    type: "Crema Marfil",
    origin: "Spain",
    finish: "All",
    thickness15: "$55-70",
    thickness20: "$70-85",
    thickness30: "$95-110",
    slug: "crema-marfil",
  },
  {
    type: "Botticino Classico",
    origin: "Italy",
    finish: "Polished",
    thickness15: "$60-75",
    thickness20: "$75-90",
    thickness30: "$100-115",
    slug: "botticino-classico",
  },
  {
    type: "Galala Beige",
    origin: "Egypt",
    finish: "All",
    thickness15: "$25-35",
    thickness20: "$35-45",
    thickness30: "$55-65",
    slug: "galala-beige",
  },
  {
    type: "Moca Cream",
    origin: "Turkey",
    finish: "Polished",
    thickness15: "$40-50",
    thickness20: "$50-60",
    thickness30: "$70-80",
    slug: "moca-cream",
  },
  {
    type: "Afyon Beige",
    origin: "Turkey",
    finish: "All",
    thickness15: "$38-48",
    thickness20: "$48-58",
    thickness30: "$68-78",
    slug: "afyon-beige",
  },
  {
    type: "Persian Silk",
    origin: "Iran",
    finish: "Polished, Satin",
    thickness15: "$50-65",
    thickness20: "$65-80",
    thickness30: "$85-100",
    slug: "persian-silk-beige",
  },
];

function stripHtml(html?: string | null) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

function formatPriceRange(low?: number | null, high?: number | null) {
  if (low && high && low !== high) {
    return `AED ${Number(low).toLocaleString("en-AE")} - ${Number(high).toLocaleString("en-AE")}`;
  }

  if (low || high) {
    return `From AED ${Number(low || high).toLocaleString("en-AE")}`;
  }

  return "Request Quote";
}

export default function Pricing() {
  const { t } = useTranslation();

  const [rows, setRows] = useState<PricingRow[]>(fallbackPricingRows);
  const [rawItems, setRawItems] = useState<MarbleTypeApiItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadPricing() {
      try {
        setLoading(true);

        const response = await fetch(`${API_BASE}/api/types/list.php?lang=en&limit=60`);

        if (!response.ok) {
          throw new Error("Failed to load pricing");
        }

        const data: { items?: MarbleTypeApiItem[] } = await response.json();
        const items = Array.isArray(data.items) ? data.items : [];

        if (!items.length) {
          return;
        }

        const mappedRows: PricingRow[] = items.map((item) => {
          const price = formatPriceRange(item.low_price, item.high_price);
          const finishText = stripHtml(item.available_finished_html) || "All finishes available";

          return {
            type: item.value,
            origin: item.origin || "Available on request",
            finish: finishText,
            thickness15: price,
            thickness20: price,
            thickness30: price,
            slug: item.slug,
          };
        });

        if (isMounted) {
          setRows(mappedRows);
          setRawItems(items);
        }
      } catch {
        if (isMounted) {
          setRows(fallbackPricingRows);
          setRawItems([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPricing();

    return () => {
      isMounted = false;
    };
  }, []);

  const priceFactors = useMemo(() => {
    const origins = Array.from(
      new Set(rawItems.map((item) => item.origin).filter(Boolean))
    ).slice(0, 4);

    const durability = Array.from(
      new Set(rawItems.map((item) => item.durability).filter(Boolean))
    ).slice(0, 4);

    return {
      origins,
      durability,
    };
  }, [rawItems]);

  const handleQuoteClick = () => {
    const message = "Please send me your latest beige marble price list and catalogue.";
    window.open(`https://wa.me/971506124240?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={t("pricing.title")}
        description={t("pricing.subtitle")}
        keywords="marble pricing, beige marble prices, marble costs, marble quotes"
      />

      <Navbar />

      <main className="flex-1">
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
              {t("pricing.title")}
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              {t("pricing.subtitle")}
            </p>

            {loading ? (
              <p className="text-sm text-muted-foreground text-center mt-4">
                Loading latest marble pricing...
              </p>
            ) : null}
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              {t("pricing.detailedTable")}
            </h2>

            <div className="overflow-x-auto mb-12">
              <table className="w-full border-collapse bg-card rounded-lg overflow-hidden shadow-[var(--shadow-elegant)]">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">{t("pricing.marbleType")}</th>
                    <th className="px-6 py-4 text-left font-semibold">{t("pricing.origin")}</th>
                    <th className="px-6 py-4 text-left font-semibold">{t("pricing.finish")}</th>
                    <th className="px-6 py-4 text-left font-semibold">{t("pricing.thickness15")}</th>
                    <th className="px-6 py-4 text-left font-semibold">{t("pricing.thickness20")}</th>
                    <th className="px-6 py-4 text-left font-semibold">{t("pricing.thickness30")}</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {rows.map((row, index) => (
                    <tr key={`${row.type}-${index}`} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4 font-medium text-foreground">
                        {row.slug ? (
                          <a href={`/types/${row.slug}`} className="hover:text-accent transition-colors">
                            {row.type}
                          </a>
                        ) : (
                          row.type
                        )}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{row.origin}</td>
                      <td className="px-6 py-4 text-muted-foreground max-w-xs line-clamp-2">
                        {row.finish}
                      </td>
                      <td className="px-6 py-4 text-accent font-semibold">{row.thickness15}</td>
                      <td className="px-6 py-4 text-accent font-semibold">{row.thickness20}</td>
                      <td className="px-6 py-4 text-accent font-semibold">{row.thickness30}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {t("pricing.priceFactors")}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {t("pricing.materialFactors")}
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• {t("pricing.marbleOrigin")}</li>
                      <li>• {t("pricing.thickness")}</li>
                      <li>• {t("pricing.tileSize")}</li>
                      <li>• {t("pricing.veining")}</li>
                      {priceFactors.origins.map((origin) => (
                        <li key={origin}>• Origin available: {origin}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {t("pricing.finishProcessing")}
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• {t("pricing.polished")}</li>
                      <li>• {t("pricing.glossy")}</li>
                      <li>• {t("pricing.satin")}</li>
                      <li>• {t("pricing.natural")}</li>
                      {priceFactors.durability.map((item) => (
                        <li key={item}>• Durability: {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-16 bg-accent/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {t("pricing.requestPriceList")}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("pricing.priceListDescription")}
            </p>
            <Button variant="premium" size="lg" onClick={handleQuoteClick}>
              {t("pricing.downloadCatalogue")}
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}