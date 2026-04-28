import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function Fabrication() {
  return (
    <ServiceDetailTemplate
      slug="fabrication"
      fallbackTitle="Expert Fabrication Services"
      fallbackDescription="State-of-the-art fabrication facility with advanced CNC technology and skilled craftsmen delivering precision results."
      ctaText="See our state-of-the-art equipment and skilled craftsmen in action."
      primaryButtonText="Request Fabrication Quote"
      secondaryButtonText="Schedule Visit"
      secondaryButtonTo="/contact"
      featureTitle="Fabrication Services"
      features={[
        {
          title: "Precision Cutting",
          description: "CNC and waterjet cutting for exact dimensions.",
        },
        {
          title: "Edge Profiling",
          description: "Multiple edge profiles including bullnose, ogee, and bevel.",
        },
        {
          title: "Surface Finishing",
          description: "Polished, honed, brushed, and textured finishes.",
        },
        {
          title: "Custom Shapes",
          description: "Complex curves, cutouts, and bespoke designs.",
        },
      ]}
      extraSectionTitle="Our Capabilities"
      extraItems={[
        {
          title: "Kitchen Countertops",
          items: ["Custom sink cutouts", "Cooktop openings", "Backsplash fabrication", "Island and peninsula tops"],
        },
        {
          title: "Bathroom Vanities",
          items: ["Vessel sink cutouts", "Faucet drilling", "Custom sizes", "Matching shower walls"],
        },
        {
          title: "Flooring & Wall Cladding",
          items: ["Custom tile sizes", "Pattern matching", "Mosaic inlays", "Edge trim and borders"],
        },
        {
          title: "Special Projects",
          items: ["Stairs and steps", "Window sills", "Fireplace surrounds", "Custom furniture pieces"],
        },
      ]}
      processTitle="Fabrication Process"
      processSteps={[
        {
          title: "Templating",
          description: "Precise measurements using digital templating technology.",
        },
        {
          title: "Design Approval",
          description: "Review layout, edge profiles, and cutouts before fabrication.",
        },
        {
          title: "CNC Fabrication",
          description: "Automated cutting and profiling for perfect accuracy.",
        },
        {
          title: "Quality Control",
          description: "Final inspection and polishing before delivery.",
        },
      ]}
    />
  );
}