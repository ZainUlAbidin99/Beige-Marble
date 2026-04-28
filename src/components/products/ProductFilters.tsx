import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";

export type FilterOption = {
  id: number;
  name: string;
};

export interface ProductFilters {
  categories: string[];
  finishes: string[];
  applicationAreas: string[];
  materials: string[];
  priceMin: number | null;
  priceMax: number | null;
}

interface ProductFiltersProps {
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
  availableCategories: FilterOption[];
  availableFinishes: FilterOption[];
  availableApplicationAreas: FilterOption[];
  availableMaterials: FilterOption[];
  priceMin: number;
  priceMax: number;
}

export default function ProductFilters({
  filters,
  onFilterChange,
  availableCategories,
  availableFinishes,
  availableApplicationAreas,
  availableMaterials,
  priceMin,
  priceMax,
}: ProductFiltersProps) {
  const handleCategoryToggle = (id: number) => {
    const value = String(id);

    const newCategories = filters.categories.includes(value)
      ? filters.categories.filter((category) => category !== value)
      : [...filters.categories, value];

    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleFinishToggle = (id: number) => {
    const value = String(id);

    const newFinishes = filters.finishes.includes(value)
      ? filters.finishes.filter((finish) => finish !== value)
      : [...filters.finishes, value];

    onFilterChange({ ...filters, finishes: newFinishes });
  };

  const handleApplicationAreaToggle = (id: number) => {
    const value = String(id);

    const newAreas = filters.applicationAreas.includes(value)
      ? filters.applicationAreas.filter((area) => area !== value)
      : [...filters.applicationAreas, value];

    onFilterChange({ ...filters, applicationAreas: newAreas });
  };

  const handleMaterialToggle = (id: number) => {
    const value = String(id);

    const newMaterials = filters.materials.includes(value)
      ? filters.materials.filter((material) => material !== value)
      : [...filters.materials, value];

    onFilterChange({ ...filters, materials: newMaterials });
  };

  const clearAllFilters = () => {
    onFilterChange({
      categories: [],
      finishes: [],
      applicationAreas: [],
      materials: [],
      priceMin: null,
      priceMax: null,
    });
  };

  const activeFilterCount =
    filters.categories.length +
    filters.finishes.length +
    filters.applicationAreas.length +
    filters.materials.length +
    (filters.priceMin !== null || filters.priceMax !== null ? 1 : 0);

  const hasPriceRange = priceMax > priceMin;

  const currentPriceMin = filters.priceMin ?? priceMin;
  const currentPriceMax = filters.priceMax ?? priceMax;

  const handlePriceChange = (value: number[]) => {
    onFilterChange({
      ...filters,
      priceMin: value[0],
      priceMax: value[1],
    });
  };

  const clearPrice = () => {
    onFilterChange({
      ...filters,
      priceMin: null,
      priceMax: null,
    });
  };

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Filters</CardTitle>

          {activeFilterCount > 0 ? (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              Clear all
              <Badge variant="secondary" className="ml-1">
                {activeFilterCount}
              </Badge>
            </button>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <Accordion
          type="multiple"
          defaultValue={["area", "category", "finish", "material", "price"]}
          className="w-full"
        >
          <AccordionItem value="area">
            <AccordionTrigger className="text-base font-semibold">
              Application Area
            </AccordionTrigger>

            <AccordionContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {availableApplicationAreas.length ? (
                  availableApplicationAreas.map((area) => (
                    <div key={area.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`area-${area.id}`}
                        checked={filters.applicationAreas.includes(String(area.id))}
                        onCheckedChange={() => handleApplicationAreaToggle(area.id)}
                      />

                      <Label
                        htmlFor={`area-${area.id}`}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {area.name}
                      </Label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No application areas found.
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="category">
            <AccordionTrigger className="text-base font-semibold">
              Category
            </AccordionTrigger>

            <AccordionContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {availableCategories.length ? (
                  availableCategories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`cat-${category.id}`}
                        checked={filters.categories.includes(String(category.id))}
                        onCheckedChange={() => handleCategoryToggle(category.id)}
                      />

                      <Label
                        htmlFor={`cat-${category.id}`}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {category.name}
                      </Label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No categories found.
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="finish">
            <AccordionTrigger className="text-base font-semibold">
              Surface Finish
            </AccordionTrigger>

            <AccordionContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {availableFinishes.length ? (
                  availableFinishes.map((finish) => (
                    <div key={finish.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`finish-${finish.id}`}
                        checked={filters.finishes.includes(String(finish.id))}
                        onCheckedChange={() => handleFinishToggle(finish.id)}
                      />

                      <Label
                        htmlFor={`finish-${finish.id}`}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {finish.name}
                      </Label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No finishes found.
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="material">
            <AccordionTrigger className="text-base font-semibold">
              Marble Type
            </AccordionTrigger>

            <AccordionContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {availableMaterials.length ? (
                  availableMaterials.map((material) => (
                    <div key={material.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`material-${material.id}`}
                        checked={filters.materials.includes(String(material.id))}
                        onCheckedChange={() => handleMaterialToggle(material.id)}
                      />

                      <Label
                        htmlFor={`material-${material.id}`}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {material.name}
                      </Label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No marble types found.
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="price">
            <AccordionTrigger className="text-base font-semibold">
              Price Range
            </AccordionTrigger>

            <AccordionContent>
              {hasPriceRange ? (
                <div className="space-y-5 px-1">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>AED {Number(currentPriceMin).toLocaleString("en-AE")}</span>
                    <span>AED {Number(currentPriceMax).toLocaleString("en-AE")}</span>
                  </div>

                  <Slider
                    value={[currentPriceMin, currentPriceMax]}
                    min={priceMin}
                    max={priceMax}
                    step={1}
                    onValueChange={handlePriceChange}
                  />

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Min AED {Number(priceMin).toLocaleString("en-AE")}</span>
                    <span>Max AED {Number(priceMax).toLocaleString("en-AE")}</span>
                  </div>

                  {(filters.priceMin !== null || filters.priceMax !== null) ? (
                    <button
                      type="button"
                      onClick={clearPrice}
                      className="text-sm text-accent hover:text-accent/80"
                    >
                      Clear price filter
                    </button>
                  ) : null}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Price range is not available.
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}