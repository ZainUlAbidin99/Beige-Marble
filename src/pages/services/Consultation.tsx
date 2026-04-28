import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function Consultation() {
  return (
    <ServiceDetailTemplate
      slug="consultation"
      fallbackTitle="Expert Consultation"
      fallbackDescription="Professional guidance on material selection, design, and technical specifications for your marble project."
      ctaText="Book a free consultation with our marble experts today."
      primaryButtonText="Book Free Consultation"
      featureTitle="Consultation Services"
      features={[
        {
          title: "Material Selection",
          description: "Expert advice on choosing the perfect marble type.",
        },
        {
          title: "Design Planning",
          description: "Layout recommendations and design concepts.",
        },
        {
          title: "Technical Guidance",
          description: "Specifications, durability, and maintenance advice.",
        },
        {
          title: "Project Planning",
          description: "Timeline and budget planning assistance.",
        },
      ]}
      extraSectionTitle="Who We Help"
      extraItems={[
        {
          title: "Homeowners",
          items: ["Kitchen renovations", "Bathroom upgrades", "Marble flooring", "Feature walls"],
        },
        {
          title: "Contractors & Designers",
          items: ["Material selection", "Technical planning", "Project estimates", "Specification support"],
        },
      ]}
      processTitle="Consultation Process"
      processSteps={[
        {
          title: "Initial Contact",
          description: "Share your project details and requirements with us.",
        },
        {
          title: "Consultation Meeting",
          description: "In-person or virtual meeting with our experts.",
        },
        {
          title: "Material Recommendations",
          description: "We present options based on your needs and budget.",
        },
        {
          title: "Project Proposal",
          description: "Detailed quote with specifications and timeline.",
        },
      ]}
    />
  );
}