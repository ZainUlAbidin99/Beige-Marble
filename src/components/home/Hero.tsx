import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroMarble from "@/assets/hero-marble.jpg";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[500px] md:min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroMarble})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-0 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 md:mb-6 leading-tight">
            Premium Beige Marble — Elegant, Durable & Timeless
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-6 md:mb-8 leading-relaxed">
            Discover our extensive collection of premium beige marble. From Omani to Armani, we source directly from quarries to bring you the finest quality at competitive prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button
              variant="premium"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => navigate("/products")}
            >
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-card/10 text-primary-foreground border-primary-foreground/30 hover:bg-card/20"
              onClick={() => {
                const message = "I want to book some beige options for my project. Please share pricing and availability.";
                window.open(`https://wa.me/971506124240?text=${encodeURIComponent(message)}`, "_blank");
              }}
            >
              Request Price Quote
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-accent/20 text-primary-foreground border-accent/50 hover:bg-accent/30"
              onClick={() => window.open("tel:+971506124240", "_self")}
            >
              📞 Call Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}