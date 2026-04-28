import bathroomDetailImg from "@/assets/applications/bathroom-detail.jpg";
import bathroomAppImg from "@/assets/bathroom-application.jpg";
import ApplicationDetailTemplate from "./ApplicationDetailTemplate";

export default function BathroomVanity() {
  return (
    <ApplicationDetailTemplate
      slug="bathroom-vanity"
      badge="Luxury Bathrooms"
      fallbackTitle="Beige Marble Bathroom Vanity Tops"
      fallbackIntro="Create a spa-like sanctuary with luxurious beige marble vanity tops. Combining elegance with practicality for your daily wellness rituals."
      heroImage={bathroomDetailImg}
      heroAlt="Beige Marble Bathroom Vanity"
      iconType="bathroom"
      benefitsTitle="Benefits of Marble Bathroom Vanities"
      benefits={[
        {
          title: "Luxury Appeal",
          description: "Creates an instant spa-like atmosphere of relaxation and sophistication.",
        },
        {
          title: "Moisture Resistant",
          description: "When properly sealed, marble handles bathroom humidity excellently.",
        },
        {
          title: "Unique Beauty",
          description: "Natural veining patterns create a one-of-a-kind vanity top.",
        },
        {
          title: "Cool Surface",
          description: "Naturally cool to touch, perfect for bathroom environments.",
        },
        {
          title: "Timeless Investment",
          description: "Adds lasting value and elegance that never goes out of style.",
        },
        {
          title: "Easy to Clean",
          description: "Smooth polished surface makes daily cleaning simple and quick.",
        },
      ]}
      recommendedTitle="Top Marble Choices for Bathrooms"
      recommendedTypes={[
        {
          name: "Crema Marfil",
          origin: "Spain",
          reason: "Classic elegance, perfect for traditional bathrooms",
          slug: "crema-marfil",
        },
        {
          name: "Perlato Sicilia",
          origin: "Italy",
          reason: "Pearl-like patterns add unique character",
          slug: "perlato-sicilia",
        },
        {
          name: "Omani Beige",
          origin: "Oman",
          reason: "Exceptional durability, moisture resistant",
          slug: "omani-beige",
        },
        {
          name: "Botticino Classico",
          origin: "Italy",
          reason: "Fine grain, sophisticated Italian style",
          slug: "botticino-classico",
        },
        {
          name: "Afyon Beige",
          origin: "Turkey",
          reason: "Uniform color, clean modern look",
          slug: "afyon-beige",
        },
        {
          name: "Daino Reale",
          origin: "Italy",
          reason: "Dramatic veining for statement bathrooms",
          slug: "daino-reale",
        },
      ]}
      featuresTitle="Our Bathroom Vanity Services"
      features={[
        "Custom sizing for any vanity cabinet",
        "Undermount and vessel sink cutouts",
        "Faucet hole drilling (single or multi-hole)",
        "Backsplash fabrication and installation",
        "Edge profile options (straight, beveled, ogee)",
        "Sealing for moisture protection",
        "Professional installation",
        "Side splash coordination",
        "Matching wall tiles available",
        "Tray and shelf inserts",
        "Decorative edge details",
        "Maintenance kit included",
      ]}
      designStylesTitle="Bathroom Design Styles"
      designStyles={[
        {
          style: "Traditional Elegance",
          desc: "Classic beige tones with ornate fixtures and details",
        },
        {
          style: "Modern Minimalist",
          desc: "Clean lines with subtle veining and contemporary fixtures",
        },
        {
          style: "Spa Luxury",
          desc: "Warm beige creating a relaxing wellness retreat",
        },
        {
          style: "Contemporary Chic",
          desc: "Bold patterns with modern design elements",
        },
        {
          style: "Rustic Natural",
          desc: "Honed finish for organic, earthy aesthetics",
        },
        {
          style: "Art Deco",
          desc: "Dramatic veining with geometric accents",
        },
      ]}
      galleryTitle="Bathroom Inspiration"
      galleryItems={[
        {
          image: bathroomDetailImg,
          alt: "Luxury Bathroom",
          title: "Modern Spa Bathroom",
          subtitle: "Double vanity with undermount sinks",
        },
        {
          image: bathroomAppImg,
          alt: "Classic Bathroom",
          title: "Classic Elegance",
          subtitle: "Traditional vanity with backsplash",
        },
      ]}
      ctaTitle="Design Your Dream Bathroom"
      ctaText="Schedule a consultation to explore marble options for your bathroom vanity. We'll help you create the perfect sanctuary."
      primaryCta="Get Free Quote"
      secondaryCta="View Marble Types"
      secondaryCtaTo="/types"
    />
  );
}