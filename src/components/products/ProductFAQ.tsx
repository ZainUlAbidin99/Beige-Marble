import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export type ProductFaqItem = {
  id: number;
  question: string;
  answer_html: string;
};

interface ProductFAQProps {
  productName: string;
  slug?: string;
  productId?: number;
  initialFaqs?: ProductFaqItem[];
}

export default function ProductFAQ({
  productName,
  slug,
  productId,
  initialFaqs = [],
}: ProductFAQProps) {
  const [dbFaqs, setDbFaqs] = useState<ProductFaqItem[]>(initialFaqs);

  useEffect(() => {
    setDbFaqs(initialFaqs);
  }, [initialFaqs]);

  useEffect(() => {
    let isMounted = true;

    async function loadFaqs() {
      if ((!slug && !productId) || initialFaqs.length > 0) return;

      try {
        const params = new URLSearchParams();
        params.set("limit", "100");

        if (slug) {
          params.set("slug", slug);
        }

        if (productId) {
          params.set("product_id", String(productId));
        }

        const response = await fetch(`${API_BASE}/api/product/faqs.php?${params}`);

        if (!response.ok) {
          throw new Error("Failed to load product FAQs");
        }

        const data = await response.json();

        if (isMounted) {
          setDbFaqs(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (isMounted) {
          setDbFaqs([]);
        }
      }
    }

    loadFaqs();

    return () => {
      isMounted = false;
    };
  }, [slug, productId, initialFaqs.length]);

  const fallbackFaqs: ProductFaqItem[] = [
    {
      id: 1,
      question: `What makes ${productName} unique?`,
      answer_html: `${productName} is distinguished by its natural color patterns, unique veining, and exceptional durability. Each piece is one-of-a-kind, formed through natural geological processes, giving your space a distinctive aesthetic.`,
    },
    {
      id: 2,
      question: "What finishes are available?",
      answer_html:
        "We offer finishes such as Polished, Glossy, Satin, Honed, and Natural depending on product availability and project requirements.",
    },
    {
      id: 3,
      question: "How do I maintain this marble?",
      answer_html:
        "Clean with pH-neutral cleaners and warm water. Avoid acidic cleaners like vinegar or lemon juice. Wipe spills immediately and seal the marble periodically with a quality penetrating sealer.",
    },
    {
      id: 4,
      question: "Is this suitable for kitchen countertops?",
      answer_html:
        "Yes, marble is heat-resistant and adds luxury to kitchens. Use cutting boards, trivets, and proper sealing to protect the surface from scratches, stains, and etching.",
    },
    {
      id: 5,
      question: "What sizes and thicknesses are available?",
      answer_html:
        "Standard tiles, slabs, and custom sizes can be supplied or fabricated. Thickness options commonly include 15mm, 20mm, and 30mm depending on the application.",
    },
    {
      id: 6,
      question: "How long does installation take?",
      answer_html:
        "Installation time depends on the project size and complexity. Small bathroom or vanity projects may take a few days, while larger flooring or cladding projects can take longer.",
    },
    {
      id: 7,
      question: "Can this marble be used in bathrooms?",
      answer_html:
        "Yes. Marble is an excellent choice for bathrooms when properly sealed and maintained. It can be used for vanity tops, shower walls, and flooring.",
    },
    {
      id: 8,
      question: "What is the price per square foot?",
      answer_html:
        "Pricing depends on marble type, finish, thickness, quantity, and fabrication requirements. Contact us for an accurate quote based on your project.",
    },
    {
      id: 9,
      question: "Do you provide warranties?",
      answer_html:
        "Yes, we provide quality assurance for supplied marble and professional workmanship support for installation projects. Exact terms depend on product and project scope.",
    },
    {
      id: 10,
      question: "Can I see samples before ordering?",
      answer_html:
        "Yes. We recommend reviewing samples before confirming your order because marble is a natural stone and each piece can vary in color, tone, and veining.",
    },
  ];

  const faqs = dbFaqs.length > 0 ? dbFaqs : fallbackFaqs;

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id || index}
                value={`item-${faq.id || index}`}
                className="bg-card rounded-lg px-6 border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <div dangerouslySetInnerHTML={{ __html: faq.answer_html }} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}