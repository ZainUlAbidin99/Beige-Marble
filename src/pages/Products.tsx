import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LanguageSEO from "@/components/seo/LanguageSEO";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProductFilters, {
  ProductFilters as FilterType,
  FilterOption,
} from "@/components/products/ProductFilters";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const WHATSAPP_NUMBER = "971506124240";

type ProductItem = {
  id: number;
  name: string;
  slug: string;
  price: number | null;
  category: string | null;
  finish: string | null;
  marble_type: string | null;
  image: string | null;
  description: string | null;
};

type ProductListResponse = {
  total: number;
  page: number;
  limit: number;
  items: ProductItem[];
};

type FilterApiResponse = {
  categories: FilterOption[];
  finishes: FilterOption[];
  applicationAreas: FilterOption[];
  marbleTypes: FilterOption[];
  price: {
    min: number;
    max: number;
  };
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

export default function Products() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const lang = i18n.language?.split("-")[0] || "en";

  const [filters, setFilters] = useState<FilterType>({
    categories: [],
    finishes: [],
    applicationAreas: [],
    materials: [],
    priceMin: null,
    priceMax: null,
  });

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const [filterOptions, setFilterOptions] = useState<FilterApiResponse>({
    categories: [],
    finishes: [],
    applicationAreas: [],
    marbleTypes: [],
    price: {
      min: 0,
      max: 0,
    },
  });

  const getLocalizedPath = (path: string) => {
    return lang !== "en" ? `/${lang}${path}` : path;
  };

  useEffect(() => {
    let isMounted = true;

    async function loadFilters() {
      try {
        const response = await fetch(
          `${API_BASE}/api/product/filters.php?lang=${encodeURIComponent(lang)}`
        );

        if (!response.ok) {
          throw new Error("Failed to load product filters");
        }

        const data: FilterApiResponse = await response.json();

        if (isMounted) {
          setFilterOptions({
            categories: Array.isArray(data.categories) ? data.categories : [],
            finishes: Array.isArray(data.finishes) ? data.finishes : [],
            applicationAreas: Array.isArray(data.applicationAreas)
              ? data.applicationAreas
              : [],
            marbleTypes: Array.isArray(data.marbleTypes) ? data.marbleTypes : [],
            price: data.price || { min: 0, max: 0 },
          });
        }
      } catch {
        if (isMounted) {
          setFilterOptions({
            categories: [],
            finishes: [],
            applicationAreas: [],
            marbleTypes: [],
            price: { min: 0, max: 0 },
          });
        }
      }
    }

    loadFilters();

    return () => {
      isMounted = false;
    };
  }, [lang]);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoadingProducts(true);

        const params = new URLSearchParams();
        params.set("lang", lang);
        params.set("page", "1");
        params.set("limit", "60");
        params.set("sort", "newest");

        if (filters.categories.length) {
          params.set("category", filters.categories.join(","));
        }

        if (filters.finishes.length) {
          params.set("finish", filters.finishes.join(","));
        }

        if (filters.applicationAreas.length) {
          params.set("application", filters.applicationAreas.join(","));
        }

        if (filters.materials.length) {
          params.set("marble", filters.materials.join(","));
        }

        if (filters.priceMin !== null) {
          params.set("price_min", String(filters.priceMin));
        }

        if (filters.priceMax !== null) {
          params.set("price_max", String(filters.priceMax));
        }

        const response = await fetch(`${API_BASE}/api/product/list.php?${params}`);

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data: ProductListResponse = await response.json();

        if (isMounted) {
          setProducts(Array.isArray(data.items) ? data.items : []);
          setTotal(Number(data.total || 0));
        }
      } catch {
        if (isMounted) {
          setProducts([]);
          setTotal(0);
        }
      } finally {
        if (isMounted) {
          setLoadingProducts(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [filters, lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [filters]);

  const productsByCategory = useMemo(() => {
    const grouped: Record<string, ProductItem[]> = {};

    products.forEach((product) => {
      const categoryName = product.category || "Marble Products";

      if (!grouped[categoryName]) {
        grouped[categoryName] = [];
      }

      grouped[categoryName].push(product);
    });

    return grouped;
  }, [products]);

  const activeFilterCount =
    filters.categories.length +
    filters.finishes.length +
    filters.applicationAreas.length +
    filters.materials.length +
    (filters.priceMin !== null || filters.priceMax !== null ? 1 : 0);

  const clearFilters = () => {
    setFilters({
      categories: [],
      finishes: [],
      applicationAreas: [],
      materials: [],
      priceMin: null,
      priceMax: null,
    });
  };

  const requestCustomQuote = () => {
    const message =
      "I need a custom beige marble quote. Please share available products, pricing, finishes, and delivery details.";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={t("products.title")}
        description={t("products.subtitle")}
        keywords="beige marble, marble products, marble tiles, custom marble"
      />

      <Navbar />

      <main className="flex-1">
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
              {t("products.title")}
            </h1>

            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              {t("products.subtitle")}
            </p>

            {loadingProducts ? (
              <p className="text-center text-sm text-muted-foreground mt-4">
                Loading latest products from database...
              </p>
            ) : null}
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="hidden lg:block">
                <ScrollArea className="h-[calc(100vh-200px)] pr-4">
                  <ProductFilters
                    filters={filters}
                    onFilterChange={setFilters}
                    availableCategories={filterOptions.categories}
                    availableFinishes={filterOptions.finishes}
                    availableApplicationAreas={filterOptions.applicationAreas}
                    availableMaterials={filterOptions.marbleTypes}
                    priceMin={filterOptions.price.min}
                    priceMax={filterOptions.price.max}
                  />
                </ScrollArea>
              </div>

              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filters
                      {activeFilterCount > 0 ? (
                        <Badge variant="secondary" className="ml-2">
                          {activeFilterCount}
                        </Badge>
                      ) : null}
                    </Button>
                  </SheetTrigger>

                  <SheetContent side="left" className="w-80">
                    <ScrollArea className="h-full pr-4">
                      <ProductFilters
                        filters={filters}
                        onFilterChange={setFilters}
                        availableCategories={filterOptions.categories}
                        availableFinishes={filterOptions.finishes}
                        availableApplicationAreas={filterOptions.applicationAreas}
                        availableMaterials={filterOptions.marbleTypes}
                        priceMin={filterOptions.price.min}
                        priceMax={filterOptions.price.max}
                      />
                    </ScrollArea>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="lg:col-span-3">
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-muted-foreground">
                    {t("products.showing")} {products.length} {t("products.of")} {total}{" "}
                    {t("products.productsText")}
                  </p>

                  {activeFilterCount > 0 ? (
                    <Button variant="outline" size="sm" onClick={clearFilters}>
                      {t("products.clearFilters")}
                    </Button>
                  ) : null}
                </div>

                {!loadingProducts && Object.entries(productsByCategory).length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />

                    <h3 className="text-xl font-semibold mb-2">
                      {t("products.noProducts")}
                    </h3>

                    <p className="text-muted-foreground mb-6">
                      {t("products.tryAdjusting")}
                    </p>

                    <Button onClick={clearFilters}>{t("products.clearFilters")}</Button>
                  </div>
                ) : (
                  Object.entries(productsByCategory).map(([category, categoryProducts]) => (
                    <div key={category} className="mb-12">
                      <h2 className="text-2xl font-bold text-foreground mb-6">
                        {category}
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {categoryProducts.map((product) => (
                          <Card
                            key={product.id}
                            className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300 cursor-pointer"
                            onClick={() =>
                              navigate(getLocalizedPath(`/product/${product.slug}`))
                            }
                          >
                            <CardContent className="p-6">
                              <div className="aspect-square bg-gradient-to-br from-secondary/30 to-accent/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                                {product.image ? (
                                  <img
                                    src={resolveImage(product.image)}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                  />
                                ) : (
                                  <Package className="w-12 h-12 text-muted-foreground/30" />
                                )}
                              </div>

                              <h3 className="text-lg font-bold text-foreground mb-2">
                                {product.name}
                              </h3>

                              {product.marble_type ? (
                                <Badge variant="secondary" className="mb-2">
                                  {product.marble_type}
                                </Badge>
                              ) : null}

                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                {product.description ||
                                  "Premium beige marble product available for supply, fabrication, delivery, and installation."}
                              </p>

                              <div className="flex flex-wrap gap-1 mb-3">
                                {product.finish ? (
                                  <Badge variant="outline" className="text-xs">
                                    {product.finish}
                                  </Badge>
                                ) : null}

                                {product.category ? (
                                  <Badge variant="outline" className="text-xs">
                                    {product.category}
                                  </Badge>
                                ) : null}
                              </div>

                              <div className="mb-4">
                                <span className="text-lg font-bold text-accent">
                                  {formatPrice(product.price)}
                                </span>
                              </div>

                              <Button
                                variant="outline"
                                className="w-full"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(getLocalizedPath(`/product/${product.slug}`));
                                }}
                              >
                                {t("products.viewDetails")}
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-accent/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {t("products.customProduct")}
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("products.customDescription")}
            </p>

            <Button variant="premium" size="lg" onClick={requestCustomQuote}>
              {t("products.requestQuote")}
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}