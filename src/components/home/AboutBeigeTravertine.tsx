import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function AboutBeigeTravertine() {
  return (
    <section className="py-16 md:py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              About Beige Travertine
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Beige travertine is a natural sedimentary stone formed from mineral deposits in hot springs and limestone caves. Known for its warm, earthy tones and unique porous texture, it's a timeless choice for both classic and contemporary designs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card className="bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Key Features</h3>
                <ul className="space-y-4">
                  {[
                    "Natural warm beige and cream tones",
                    "Unique porous texture with natural pitting",
                    "Excellent durability and longevity",
                    "Versatile for indoor and outdoor use",
                    "Easy to maintain with proper sealing",
                    "Environmentally friendly natural stone"
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Popular Applications</h3>
                <ul className="space-y-4">
                  {[
                    "Flooring - Living rooms, hallways, and outdoor patios",
                    "Wall Cladding - Interior and exterior facades",
                    "Bathroom Surfaces - Vanities, shower walls, and floors",
                    "Kitchen Backsplashes - Heat-resistant and stylish",
                    "Pool Decking - Non-slip and weather-resistant",
                    "Landscaping - Garden paths and outdoor features"
                  ].map((application, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{application}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
              Why Choose Beige Travertine?
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Beige travertine offers a perfect balance of natural beauty, durability, and versatility. Its neutral color palette complements any design style, from rustic to modern. The stone's natural variations ensure that each installation is unique, adding character and elegance to your space. With proper care and maintenance, beige travertine can last for generations, making it a sustainable and cost-effective choice for homeowners and designers alike.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
