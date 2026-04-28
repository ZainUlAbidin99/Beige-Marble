import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

type MarbleTypeApiItem = {
  marble_type_id: number;
  value: string;
  slug: string;
  origin?: string | null;
  color_tone?: string | null;
  veining?: string | null;
  durability?: string | null;
  low_price?: number | null;
  high_price?: number | null;
  offer_count?: number;
};

type PricingRow = {
  type: string;
  grade: string;
  polished: string;
  honed: string;
  satin: string;
  features: string[];
};

const fallbackPricingData: PricingRow[] = [
  {
    type: "Omani Beige Marble",
    grade: "Premium A",
    polished: "85 AED/sqft",
    honed: "80 AED/sqft",
    satin: "82 AED/sqft",
    features: ["Consistent color", "Minimal veining", "High durability"],
  },
  {
    type: "Armani Beige Marble",
    grade: "Luxury",
    polished: "120 AED/sqft",
    honed: "115 AED/sqft",
    satin: "118 AED/sqft",
    features: ["Distinctive veining", "Premium finish", "Exclusive patterns"],
  },
  {
    type: "Burdur Beige Marble",
    grade: "Standard A",
    polished: "75 AED/sqft",
    honed: "70 AED/sqft",
    satin: "73 AED/sqft",
    features: ["Classic appearance", "Cost-effective", "Reliable quality"],
  },
  {
    type: "Travertine Beige",
    grade: "Premium",
    polished: "95 AED/sqft",
    honed: "90 AED/sqft",
    satin: "93 AED/sqft",
    features: ["Natural texture", "Outdoor suitable", "Weather-resistant"],
  },
];

function formatPriceRange(low?: number | null, high?: number | null) {
  if (low && high && low !== high) {
    return `AED ${Number(low).toLocaleString("en-AE")} - ${Number(high).toLocaleString("en-AE")}`;
  }

  if (low || high) {
    return `From AED ${Number(low || high).toLocaleString("en-AE")}`;
  }

  return "Request Quote";
}

export default function PricingTable() {
  const [pricingData, setPricingData] = useState<PricingRow[]>(fallbackPricingData);

  useEffect(() => {
    let isMounted = true;

    async function loadPricing() {
      try {
        const response = await fetch(`${API_BASE}/api/types/list.php?lang=en&limit=4`);
        if (!response.ok) throw new Error("Failed to load pricing");

        const data: { items?: MarbleTypeApiItem[] } = await response.json();
        const items = Array.isArray(data.items) ? data.items.slice(0, 4) : [];

        if (!items.length) return;

        const mapped: PricingRow[] = items.map((item, index) => {
          const priceRange = formatPriceRange(item.low_price, item.high_price);

          return {
            type: item.value || fallbackPricingData[index]?.type || "Beige Marble",
            grade: item.durability || item.origin || fallbackPricingData[index]?.grade || "Premium",
            polished: priceRange,
            honed: priceRange,
            satin: priceRange,
            features: [
              item.color_tone ? `Color tone: ${item.color_tone}` : fallbackPricingData[index]?.features[0] || "Premium beige tone",
              item.veining ? `Veining: ${item.veining}` : fallbackPricingData[index]?.features[1] || "Natural stone character",
              item.offer_count ? `${item.offer_count} available product options` : fallbackPricingData[index]?.features[2] || "Suitable for luxury applications",
            ],
          };
        });

        if (isMounted) {
          setPricingData(mapped);
        }
      } catch {
        if (isMounted) {
          setPricingData(fallbackPricingData);
        }
      }
    }

    loadPricing();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-16 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Beige Marble Slab Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing for our premium marble slabs. All prices in AED per square foot, including material supply.
          </p>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary/10">
                <th className="border border-border p-4 text-left font-bold text-foreground">Marble Type</th>
                <th className="border border-border p-4 text-left font-bold text-foreground">Grade</th>
                <th className="border border-border p-4 text-center font-bold text-foreground">Polished Finish</th>
                <th className="border border-border p-4 text-center font-bold text-foreground">Honed Finish</th>
                <th className="border border-border p-4 text-center font-bold text-foreground">Satin Finish</th>
                <th className="border border-border p-4 text-left font-bold text-foreground">Key Features</th>
              </tr>
            </thead>
            <tbody>
              {pricingData.map((item, index) => (
                <tr key={`${item.type}-${index}`} className="hover:bg-muted/30 transition-colors">
                  <td className="border border-border p-4 font-semibold text-foreground">{item.type}</td>
                  <td className="border border-border p-4 text-muted-foreground">{item.grade}</td>
                  <td className="border border-border p-4 text-center font-bold text-accent">{item.polished}</td>
                  <td className="border border-border p-4 text-center font-bold text-accent">{item.honed}</td>
                  <td className="border border-border p-4 text-center font-bold text-accent">{item.satin}</td>
                  <td className="border border-border p-4">
                    <ul className="space-y-1">
                      {item.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {pricingData.map((item, index) => (
            <Card key={`${item.type}-${index}`} className="hover:shadow-[var(--shadow-elegant)] transition-all">
              <CardHeader>
                <CardTitle className="text-xl">{item.type}</CardTitle>
                <p className="text-sm text-muted-foreground">Grade: {item.grade}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1">Polished</p>
                    <p className="text-lg font-bold text-accent">{item.polished}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1">Honed</p>
                    <p className="text-lg font-bold text-accent">{item.honed}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1">Satin</p>
                    <p className="text-lg font-bold text-accent">{item.satin}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Key Features:</p>
                  <ul className="space-y-1">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            * Prices are subject to change based on quantity, thickness, and custom requirements. Installation charges extra.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Contact us for volume discounts and custom quotations.
          </p>
        </div>
      </div>
    </section>
  );
}