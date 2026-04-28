import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function Showroom() {
  return (
    <ServiceDetailTemplate
      slug="showroom"
      fallbackTitle="Visit Our Showroom & Fabrication Yard"
      fallbackDescription="Experience our extensive marble collection in person and tour our state-of-the-art fabrication facility."
      ctaText="Schedule your visit today and experience our premium marble collection."
      primaryButtonText="Call to Schedule Visit"
      secondaryButtonText="Send Inquiry"
      secondaryButtonTo="/contact"
      featureTitle="Showroom Features"
      features={[
        {
          title: "Large Display Space",
          description: "Comfortable showroom with a premium browsing area.",
        },
        {
          title: "Extensive Slab Collection",
          description: "Browse marble slabs and samples from around the world.",
        },
        {
          title: "Consultation Area",
          description: "Discuss your project with our marble specialists.",
        },
        {
          title: "Fabrication Guidance",
          description: "Understand cutting, finishing, and installation options.",
        },
      ]}
      extraSectionTitle="What to Expect"
      extraItems={[
        {
          title: "Showroom Visit",
          items: ["Browse marble slabs", "Compare finishes", "Take samples", "Discuss pricing"],
        },
        {
          title: "Expert Support",
          items: ["Material selection", "Design advice", "Project planning", "Installation guidance"],
        },
      ]}
      processTitle="Visit Process"
      processSteps={[
        {
          title: "Schedule Your Visit",
          description: "Call us or send an enquiry to book a convenient time.",
        },
        {
          title: "Explore Materials",
          description: "Review marble slabs, tiles, textures, and finishes in person.",
        },
        {
          title: "Discuss Your Project",
          description: "Our experts help you choose suitable materials and services.",
        },
        {
          title: "Receive Quote",
          description: "Get a clear quotation based on your project needs.",
        },
      ]}
    />
  );
}