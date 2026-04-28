import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function Installation() {
  return (
    <ServiceDetailTemplate
      slug="installation"
      fallbackTitle="Professional Installation"
      fallbackDescription="Expert installation services by certified professionals ensuring flawless results and long-lasting beauty."
      ctaText="Get a free installation quote from our expert team."
      primaryButtonText="Request Installation Quote"
      featureTitle="Why Choose Our Installation Team"
      features={[
        {
          title: "Certified Experts",
          description: "Trained and certified installation professionals.",
        },
        {
          title: "15+ Years Experience",
          description: "Extensive experience with all types of marble installations.",
        },
        {
          title: "Advanced Tools",
          description: "Professional-grade equipment for perfect installation.",
        },
        {
          title: "Quality Guarantee",
          description: "We stand behind our workmanship with warranties.",
        },
      ]}
      extraSectionTitle="Installation Services"
      extraItems={[
        {
          title: "Countertop Installation",
          items: ["Kitchen countertops", "Bathroom vanity tops", "Backsplash installation", "Sink and faucet integration"],
        },
        {
          title: "Flooring Installation",
          items: ["Residential flooring", "Commercial flooring", "Pattern layouts", "Sealing and finishing"],
        },
        {
          title: "Wall Cladding",
          items: ["Interior walls", "Exterior walls", "Shower walls", "Feature walls"],
        },
        {
          title: "Special Projects",
          items: ["Staircases", "Fireplace surrounds", "Window sills", "Custom furniture pieces"],
        },
      ]}
      processTitle="Installation Process"
      processSteps={[
        {
          title: "Site Assessment",
          description: "Our team visits to evaluate the installation area and requirements.",
        },
        {
          title: "Surface Preparation",
          description: "Proper leveling, cleaning, and preparation of installation surface.",
        },
        {
          title: "Expert Installation",
          description: "Precise placement, leveling, and securing of marble pieces.",
        },
        {
          title: "Finishing & Sealing",
          description: "Final cleanup, sealing, and quality inspection.",
        },
      ]}
    />
  );
}