import flooringDetailImg from "@/assets/applications/flooring-detail.jpg";
import flooringAppImg from "@/assets/flooring-application.jpg";
import ApplicationDetailTemplate from "./ApplicationDetailTemplate";

export default function Flooring() {
  return (
    <ApplicationDetailTemplate
      slug="flooring"
      badge="Premium Flooring"
      fallbackTitle="Beige Marble Flooring"
      fallbackIntro="Elevate your space with luxurious beige marble flooring. Perfect for residential, commercial, and hospitality applications where elegance meets durability."
      heroImage={flooringDetailImg}
      heroAlt="Beige Marble Flooring"
      iconType="flooring"
      benefitsTitle="Advantages of Marble Flooring"
      benefits={[
        {
          title: "Timeless Beauty",
          description: "Classic elegance that enhances property value for generations.",
        },
        {
          title: "High Durability",
          description: "Withstands heavy foot traffic in both residential and commercial spaces.",
        },
        {
          title: "Cool Underfoot",
          description: "Naturally cool surface, ideal for warm climates like UAE.",
        },
        {
          title: "Easy Maintenance",
          description: "Simple cleaning routine keeps floors looking pristine.",
        },
        {
          title: "Reflects Light",
          description: "Polished surface amplifies natural light, brightening spaces.",
        },
        {
          title: "Versatile Application",
          description: "Perfect for living rooms, hallways, lobbies, and commercial areas.",
        },
      ]}
      recommendedTitle="Best Marble Types for Flooring"
      recommendedTypes={[
        {
          name: "Trani Fiorito",
          origin: "Italy",
          reason: "Specifically popular for flooring, warm uniform texture",
          slug: "trani-fiorito",
        },
        {
          name: "Crema Marfil",
          origin: "Spain",
          reason: "World's most famous choice, timeless elegance",
          slug: "crema-marfil",
        },
        {
          name: "Burdur Beige",
          origin: "Turkey",
          reason: "Excellent polish, light consistent color",
          slug: "burdur-beige",
        },
        {
          name: "Moca Cream",
          origin: "Turkey",
          reason: "Fine lines create modern aesthetic, great for large areas",
          slug: "moca-cream",
        },
        {
          name: "Botticino Classico",
          origin: "Italy",
          reason: "Fine grain, classic Italian quality",
          slug: "botticino-classico",
        },
        {
          name: "Beige Levante",
          origin: "Spain",
          reason: "Consistent warm tone, hotel-quality",
          slug: "beige-levante",
        },
      ]}
      featuresTitle="Professional Marble Flooring Services"
      features={[
        "Professional measurement and site assessment",
        "Subfloor preparation and leveling",
        "Moisture barrier preparation where required",
        "Precision tile laying with proper spacing",
        "Custom marble cutting for corners and edges",
        "Polished, honed, tumbled, brushed, and leathered finish guidance",
        "Grouting, sealing, polishing, and final cleanup",
        "Residential villa and apartment flooring",
        "Hotel lobby and commercial flooring",
        "Hallway, corridor, and entrance installation",
        "Care and maintenance guidance",
        "Complete UAE delivery and installation support",
      ]}
      infoCardsTitle="Available Sizes & Finishes"
      infoCards={[
        {
          title: "Tile Sizes",
          items: [
            '12" x 12" (305 x 305 mm) - Standard',
            '18" x 18" (457 x 457 mm) - Popular',
            '24" x 24" (610 x 610 mm) - Modern',
            '32" x 32" (800 x 800 mm) - Large format',
            '36" x 36" (900 x 900 mm) - Premium',
            "Custom sizes available",
          ],
        },
        {
          title: "Finish Options",
          items: [
            "Polished - Mirror-like shine, modern look",
            "Honed - Matte smooth, contemporary feel",
            "Tumbled - Aged rustic appearance",
            "Brushed - Textured subtle finish",
            "Leathered - Soft tactile surface",
            "Combination finishes available",
          ],
        },
      ]}
      processTitle="Professional Installation Process"
      processSteps={[
        {
          step: "1",
          title: "Site Assessment",
          desc: "Measure and evaluate flooring area and subfloor condition",
        },
        {
          step: "2",
          title: "Preparation",
          desc: "Level subfloor, apply moisture barrier, and prepare adhesive",
        },
        {
          step: "3",
          title: "Installation",
          desc: "Precise tile laying with proper spacing and alignment",
        },
        {
          step: "4",
          title: "Finishing",
          desc: "Grouting, sealing, polishing, and final cleanup",
        },
      ]}
      spacesTitle="Perfect for Every Space"
      spaces={[
        "Living Rooms",
        "Dining Areas",
        "Hallways & Corridors",
        "Hotel Lobbies",
        "Office Reception",
        "Shopping Malls",
        "Restaurants",
        "Conference Rooms",
        "Residential Entrances",
        "Luxury Apartments",
        "Villas",
        "Commercial Buildings",
      ]}
      galleryTitle="Flooring Inspiration"
      galleryItems={[
        {
          image: flooringDetailImg,
          alt: "Beige Marble Flooring",
          title: "Luxury Marble Flooring",
          subtitle: "Elegant flooring for large spaces",
        },
        {
          image: flooringAppImg,
          alt: "Elegant Flooring",
          title: "Elegant Flooring",
          subtitle: "Durable finish for residential and commercial spaces",
        },
      ]}
      ctaTitle="Transform Your Space with Marble Flooring"
      ctaText="Get a customized quote for your marble flooring project. Our team provides complete installation services across all UAE emirates."
      primaryCta="Request Free Quote"
      secondaryCta="View Installation Gallery"
      secondaryCtaTo="/gallery"
    />
  );
}