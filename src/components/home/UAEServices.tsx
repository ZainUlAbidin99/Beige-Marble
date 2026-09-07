import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Package, Truck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import abuDhabiImg from "@/assets/states/abu-dhabi.jpg";
import dubaiImg from "@/assets/states/dubai.jpg";
import sharjahImg from "@/assets/states/sharjah.jpg";
import ajmanImg from "@/assets/states/ajman.jpg";
import rasAlKhaimahImg from "@/assets/states/ras-al-khaimah.jpg";
import fujairahImg from "@/assets/states/fujairah.jpg";
import ummAlQuwainImg from "@/assets/states/umm-al-quwain.jpg";

const states = [
  {
    name: "Abu Dhabi",
    slug: "abu-dhabi",
    image: abuDhabiImg,
    description: "Premium beige marble solutions in the capital city",
  },
  {
    name: "Dubai",
    slug: "dubai",
    image: dubaiImg,
    description: "Luxury marble services for Dubai's finest projects",
  },
  {
    name: "Sharjah",
    slug: "sharjah",
    image: sharjahImg,
    description: "Quality marble installations across Sharjah",
  },
  {
    name: "Ajman",
    slug: "ajman",
    image: ajmanImg,
    description: "Expert marble services in Ajman",
  },
  {
    name: "Ras Al Khaimah",
    slug: "ras-al-khaimah",
    image: rasAlKhaimahImg,
    description: "Comprehensive marble solutions in RAK",
  },
  {
    name: "Fujairah",
    slug: "fujairah",
    image: fujairahImg,
    description: "Professional marble services in Fujairah",
  },
  {
    name: "Umm Al Quwain",
    slug: "umm-al-quwain",
    image: ummAlQuwainImg,
    description: "Complete marble solutions in UAQ",
  },
];

const services = [
  {
    icon: Package,
    title: "Material Supply",
    description: "Premium beige marble directly from quarries",
  },
  {
    icon: Wrench,
    title: "Fabrication",
    description: "Custom cutting and finishing services",
  },
  {
    icon: Truck,
    title: "Delivery",
    description: "Fast and safe delivery across UAE",
  },
  {
    icon: CheckCircle2,
    title: "Installation",
    description: (
      <>
        Professional installation by experts, with specialist{" "}
        <a
          href="https://uaemarblefixing.com/"
          className="font-medium text-foreground underline underline-offset-2 hover:text-accent"
        >
          marble fixing
        </a>{" "}
        for UAE projects where the stone type, slab dimensions, substrate, alignment, and fixing method all matter.
      </>
    ),
  },
];

export default function UAEServices() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Services Across All UAE States
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Complete marble solutions from material supply to installation
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16 max-w-5xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-card p-6 rounded-lg shadow-[var(--shadow-card)] border border-border/50">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-3">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* States Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {states.map((state) => (
            <Link
              key={state.slug}
              to={`/services/${state.slug}`}
              className="group bg-card rounded-lg overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 border border-border/50"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={state.image}
                  alt={`${state.name} marble services`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-foreground mb-1">{state.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground mb-4">{state.description}</p>
                <Button variant="ghost" className="group-hover:text-accent transition-colors">
                  View Services <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
