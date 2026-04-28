import kitchenDetailImg from "@/assets/applications/kitchen-detail.jpg";
import kitchenAppImg from "@/assets/kitchen-application.jpg";
import ApplicationDetailTemplate from "./ApplicationDetailTemplate";

export default function KitchenCountertops() {
  return (
    <ApplicationDetailTemplate
      slug="kitchen-countertops"
      badge="Application Spotlight"
      fallbackTitle="Beige Marble Kitchen Countertops"
      fallbackIntro="Transform your kitchen into a culinary masterpiece with elegant beige marble countertops. Combining timeless beauty with exceptional durability for the heart of your home."
      heroImage={kitchenDetailImg}
      heroAlt="Beige Marble Kitchen Countertops"
      iconType="kitchen"
      benefitsTitle="Why Choose Beige Marble for Kitchens?"
      benefits={[
        {
          title: "Timeless Elegance",
          description: "Beige marble never goes out of style, adding lasting value and beauty to your kitchen.",
        },
        {
          title: "Heat Resistant",
          description: "Natural resistance to heat makes it perfect for busy kitchens and hot cookware.",
        },
        {
          title: "Unique Patterns",
          description: "Each slab is one-of-a-kind with natural veining that creates distinctive character.",
        },
        {
          title: "Easy Maintenance",
          description: "With proper sealing, beige marble is easy to clean and maintain for daily use.",
        },
        {
          title: "Increases Home Value",
          description: "Marble countertops are a premium feature that significantly boosts property value.",
        },
        {
          title: "Versatile Design",
          description: "Complements any kitchen style from traditional to contemporary aesthetics.",
        },
      ]}
      recommendedTitle="Best Beige Marble Types for Kitchens"
      recommendedTypes={[
        {
          name: "Crema Marfil",
          origin: "Spain",
          reason: "Soft tones, excellent durability, most popular choice",
          slug: "crema-marfil",
        },
        {
          name: "Omani Beige",
          origin: "Oman",
          reason: "Superior heat resistance, perfect for busy kitchens",
          slug: "omani-beige",
        },
        {
          name: "Moca Cream",
          origin: "Turkey",
          reason: "Fine linear veins, modern aesthetic, consistent quality",
          slug: "moca-cream",
        },
        {
          name: "Botticino Classico",
          origin: "Italy",
          reason: "Fine grain, classic Italian elegance, timeless appeal",
          slug: "botticino-classico",
        },
        {
          name: "Burdur Beige",
          origin: "Turkey",
          reason: "Light consistent color, excellent polish, modern look",
          slug: "burdur-beige",
        },
        {
          name: "Persian Silk Beige",
          origin: "Iran",
          reason: "Unique silk-like veins, luxury appearance",
          slug: "persian-silk-beige",
        },
      ]}
      featuresTitle="What's Included in Our Kitchen Installation"
      features={[
        "Professional measurement and templating",
        "Custom edge profiles (bullnose, ogee, beveled)",
        "Precision cutting and fabrication",
        "Reinforcement for overhangs and islands",
        "Expert installation by certified technicians",
        "Sealing and polishing for protection",
        "Backsplash coordination and installation",
        "Sink and faucet cutouts",
        "Cleanup and debris removal",
        "Care and maintenance guide",
        "Warranty on workmanship",
        "Post-installation support",
      ]}
      processTitle="Our Installation Process"
      processSteps={[
        {
          step: "1",
          title: "Consultation",
          desc: "Select your marble type and discuss requirements",
        },
        {
          step: "2",
          title: "Measurement",
          desc: "Precise templating of your kitchen space",
        },
        {
          step: "3",
          title: "Fabrication",
          desc: "Custom cutting and edge finishing",
        },
        {
          step: "4",
          title: "Installation",
          desc: "Professional installation with quality guarantee",
        },
      ]}
      galleryTitle="Kitchen Inspiration Gallery"
      galleryItems={[
        {
          image: kitchenAppImg,
          alt: "Modern Kitchen",
          title: "Modern Island",
          subtitle: "Beige marble countertop island",
        },
        {
          image: kitchenDetailImg,
          alt: "Classic Kitchen",
          title: "Classic Design",
          subtitle: "Elegant kitchen countertop design",
        },
        {
          image: kitchenAppImg,
          alt: "Luxury Kitchen",
          title: "Luxury Kitchen",
          subtitle: "Premium beige marble kitchen inspiration",
        },
      ]}
      ctaTitle="Ready to Transform Your Kitchen?"
      ctaText="Get a free consultation and quote for your beige marble kitchen countertops. Our experts will guide you through every step of the process."
      primaryCta="Get Free Quote"
      secondaryCta="Schedule Consultation"
      secondaryCtaTo="/contact"
    />
  );
}