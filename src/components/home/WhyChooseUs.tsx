import { CheckCircle2 } from "lucide-react";

const features = [
  "Direct quarry sourcing",
  "Competitive pricing on Omani Beige Marble and all varieties",
  "Custom finishes: Polished, Satin, Natural, Glossy",
  "Fast global delivery",
  "Expert consultation services",
  "Quality certification guarantee",
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Your trusted partner for premium beige marble solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-card rounded-lg shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
                <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
