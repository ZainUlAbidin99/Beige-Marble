import omaniBeige from "@/assets/omani-beige.jpg";
import TypeDetailTemplate from "./TypeDetailTemplate";

export default function OmaniBeige() {
  return (
    <TypeDetailTemplate
      slug="omani-beige"
      fallbackTitle="Omani Beige Marble"
      fallbackDescription="Sourced from the finest quarries in Oman, Omani Beige Marble features warm beige tones with subtle cream veining, creating an elegant and timeless aesthetic."
      fallbackImage={omaniBeige}
      featureBacklink={{
        href: "https://uaemarblefixing.com/",
        anchor: "professional marble installation",
      }}
    />
  );
}