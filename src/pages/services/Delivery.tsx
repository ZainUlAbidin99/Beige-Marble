import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function Delivery() {
  return (
    <ServiceDetailTemplate
      slug="delivery"
      fallbackTitle="Reliable Delivery Services"
      fallbackDescription="Safe, timely delivery across all UAE emirates with professional handling and secure packaging."
      ctaText="Fast, reliable delivery services across UAE."
      primaryButtonText="Request Delivery Quote"
      featureTitle="Delivery Features"
      features={[
        {
          title: "UAE-Wide Coverage",
          description: "Delivery to all seven emirates including remote areas.",
        },
        {
          title: "On-Time Delivery",
          description: "Scheduled deliveries with reliable coordination.",
        },
        {
          title: "Secure Packaging",
          description: "Professional crating and padding to prevent damage.",
        },
        {
          title: "Modern Fleet",
          description: "Well-maintained trucks with professional handling.",
        },
      ]}
      extraSectionTitle="Service Areas"
      extraItems={[
        {
          title: "Fast Delivery Areas",
          items: ["Dubai - Same Day", "Sharjah - Same Day", "Ajman - Same Day", "Abu Dhabi - 1-2 Days"],
        },
        {
          title: "Extended Coverage",
          items: ["Ras Al Khaimah - 1-2 Days", "Umm Al Quwain - 1-2 Days", "Fujairah - 2-3 Days", "Al Ain - 2-3 Days"],
        },
      ]}
      processTitle="Delivery Process"
      processSteps={[
        {
          title: "Delivery Scheduling",
          description: "We coordinate a convenient delivery time with you.",
        },
        {
          title: "Professional Packaging",
          description: "Marble is carefully wrapped and secured in protective materials.",
        },
        {
          title: "Safe Transportation",
          description: "Experienced drivers ensure smooth delivery to your location.",
        },
        {
          title: "Inspection & Handover",
          description: "You inspect the materials and sign off on delivery.",
        },
      ]}
    />
  );
}