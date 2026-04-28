import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the difference between beige marble and beige travertine?",
    answer: "Beige marble is a metamorphic rock with a smooth, polished surface and subtle veining, while beige travertine is a sedimentary stone with a naturally porous texture and earthy appearance. Marble typically has a more refined, luxurious look, whereas travertine offers a rustic, natural aesthetic."
  },
  {
    question: "What finishes are available for beige marble?",
    answer: "We offer multiple finishes including Polished (mirror-like shine), Glossy (high shine), Satin (semi-polished with soft sheen), and Natural (raw textured surface). Each finish offers different aesthetics and slip resistance properties suitable for various applications."
  },
  {
    question: "How do I maintain beige marble flooring?",
    answer: "Clean regularly with pH-neutral cleaners, avoid acidic substances like vinegar or lemon juice, wipe spills immediately to prevent staining, seal the marble every 6-12 months, and use mats in high-traffic areas. Professional cleaning is recommended annually for best results."
  },
  {
    question: "Is beige marble suitable for kitchen countertops?",
    answer: "Yes, beige marble makes excellent kitchen countertops due to its heat resistance, durability, and elegant appearance. However, it requires proper sealing and regular maintenance. Use cutting boards and trivets to protect the surface from scratches and extreme heat."
  },
  {
    question: "What are the standard tile sizes available?",
    answer: "We offer various sizes including 600x600mm (2x2 ft), 800x800mm (2.5x2.5 ft), 300x600mm, and custom slab sizes. Thickness options include 15mm, 20mm, and 30mm depending on the application and structural requirements."
  },
  {
    question: "Do you provide installation services?",
    answer: "Yes, we provide complete installation services across all UAE states including material supply, fabrication, delivery, and professional installation. Our experienced team ensures precision and quality in every project."
  },
  {
    question: "What is the price range for beige marble?",
    answer: "Prices vary based on marble type, origin, finish, thickness, and quantity. We offer competitive pricing with direct quarry sourcing. Contact us for a detailed quote based on your specific requirements and project size."
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery times vary based on order size and location. For in-stock items within UAE, delivery typically takes 3-7 business days. Custom orders or international shipping may take 2-4 weeks. We provide tracking information for all shipments."
  },
  {
    question: "Can beige marble be used outdoors?",
    answer: "Certain types of beige marble can be used outdoors, but it's important to choose varieties with high density and weather resistance. Travertine is particularly well-suited for outdoor applications. Proper sealing and maintenance are essential for outdoor installations."
  },
  {
    question: "Do you offer samples before ordering?",
    answer: "Yes, we provide sample pieces so you can see and feel the actual marble before making a purchase decision. Contact our sales team to request samples of your preferred marble types and finishes."
  }
];

export default function FAQ() {
  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our beige marble products and services
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
