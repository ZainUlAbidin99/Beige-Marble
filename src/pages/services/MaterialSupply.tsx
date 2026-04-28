import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function MaterialSupply() {
  return (
    <ServiceDetailTemplate
      slug="material-supply"
      fallbackTitle="Premium Material Supply"
      fallbackDescription="Direct sourcing from the world's finest quarries, delivering exceptional quality beige marble at competitive prices."
      ctaText="Contact us today for material availability and pricing."
      primaryButtonText="Request Quote"
      secondaryButtonText="View Products"
      secondaryButtonTo="/products"
      featureTitle="What We Offer"
      features={[
        {
          title: "Global Sourcing",
          description: "Direct partnerships with quarries in Turkey, Italy, Spain, Egypt, and Iran.",
        },
        {
          title: "Quality Assured",
          description: "Every slab is inspected and certified before delivery.",
        },
        {
          title: "Best Prices",
          description: "Direct sourcing helps deliver competitive pricing.",
        },
        {
          title: "Large Inventory",
          description: "Extensive stock ensuring quick delivery times.",
        },
      ]}
      processTitle="Our Supply Process"
      processSteps={[
        {
          title: "Consultation & Selection",
          description: "We discuss your requirements and help you select the perfect marble type.",
        },
        {
          title: "Quality Inspection",
          description: "Each slab is carefully inspected and checked for quality.",
        },
        {
          title: "Secure Packaging",
          description: "Professional packaging ensures safe transportation without damage.",
        },
        {
          title: "Timely Delivery",
          description: "Fast and reliable delivery to your location across UAE.",
        },
      ]}
    />
  );
}