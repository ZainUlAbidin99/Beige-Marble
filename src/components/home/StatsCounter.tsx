import { useEffect, useState } from "react";
import { TrendingUp, Users, Package } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    label: "Projects Completed",
    target: 2500,
    suffix: "+",
  },
  {
    icon: Users,
    label: "Happy Customers",
    target: 5000,
    suffix: "+",
  },
  {
    icon: Package,
    label: "Products Delivered",
    target: 50000,
    suffix: "+",
  },
];

export default function StatsCounter() {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            stats.forEach((stat, index) => {
              const duration = 2000;
              const steps = 60;
              const increment = stat.target / steps;
              let current = 0;
              
              const timer = setInterval(() => {
                current += increment;
                if (current >= stat.target) {
                  setCounts(prev => {
                    const newCounts = [...prev];
                    newCounts[index] = stat.target;
                    return newCounts;
                  });
                  clearInterval(timer);
                } else {
                  setCounts(prev => {
                    const newCounts = [...prev];
                    newCounts[index] = Math.floor(current);
                    return newCounts;
                  });
                }
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("stats-counter");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section id="stats-counter" className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Success Story
            </h2>
            <p className="text-lg text-muted-foreground">
              Delivering excellence across the UAE with premium beige marble solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-lg p-8 text-center shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 border border-border/50"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                    {counts[index].toLocaleString()}{stat.suffix}
                  </div>
                  <div className="text-lg text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
