import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Interior Designer",
    rating: 5,
    text: "Exceptional quality beige marble! The Omani Beige we used for our luxury hotel project exceeded all expectations. Perfect finish and color consistency.",
    project: "Luxury Hotel Lobby",
  },
  {
    name: "Michael Chen",
    role: "Architect",
    rating: 5,
    text: "Their range of beige marble products is impressive. We've used their tiles and slabs in multiple residential projects with consistently excellent results.",
    project: "Residential Complex",
  },
  {
    name: "Emma Williams",
    role: "Homeowner",
    rating: 5,
    text: "Beautiful Armani Beige marble for my kitchen countertops. The team was professional, pricing was competitive, and the installation was flawless.",
    project: "Kitchen Renovation",
  },
  {
    name: "David Martinez",
    role: "Builder",
    rating: 5,
    text: "Reliable supplier with excellent product quality. The direct quarry sourcing ensures authenticity and the best prices in the market.",
    project: "Commercial Building",
  },
  {
    name: "Jennifer Adams",
    role: "Property Developer",
    rating: 5,
    text: "Outstanding service from start to finish. The Crema Marfil marble we ordered arrived on time and in perfect condition. Highly recommend!",
    project: "Luxury Apartments",
  },
  {
    name: "Robert Lee",
    role: "Contractor",
    rating: 5,
    text: "Best marble supplier in the region. Competitive pricing, premium quality, and excellent customer support. Our go-to supplier for all projects.",
    project: "Commercial Shopping Mall",
  },
  {
    name: "Lisa Thompson",
    role: "Interior Decorator",
    rating: 5,
    text: "The Persian Silk marble is absolutely stunning! My clients were thrilled with the result. The veining is exquisite and adds luxury to any space.",
    project: "Private Villa",
  },
  {
    name: "Ahmed Hassan",
    role: "Architect",
    rating: 5,
    text: "Professional team with deep knowledge of marble. They helped us select the perfect Botticino Classico for our museum project. Flawless execution!",
    project: "Cultural Museum",
  },
  {
    name: "Sophia Rodriguez",
    role: "Homeowner",
    rating: 5,
    text: "Transformed our bathroom with their gorgeous beige marble. The installation team was efficient and the quality is top-notch. Worth every penny!",
    project: "Master Bathroom Remodel",
  },
  {
    name: "William Chang",
    role: "Hotel Manager",
    rating: 5,
    text: "We've used their marble for our hotel chain across UAE. Consistent quality, reliable delivery, and competitive pricing. Excellent business partner!",
    project: "5-Star Hotel Chain",
  },
];

export default function Reviews() {
  return (
    <section className="py-16 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by architects, designers, and homeowners worldwide
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-7xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300 h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 text-sm italic flex-grow">
                      "{review.text}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <p className="font-semibold text-foreground">{review.name}</p>
                      <p className="text-sm text-muted-foreground">{review.role}</p>
                      <p className="text-xs text-accent mt-1">{review.project}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-full">
            <Star className="w-5 h-5 fill-accent text-accent" />
            <span className="text-2xl font-bold text-foreground">4.9</span>
            <span className="text-muted-foreground">/ 5.0 Average Rating</span>
            <span className="text-muted-foreground ml-2">(1,200+ Reviews)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
