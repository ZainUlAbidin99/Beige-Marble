import dubaiImg from "@/assets/states/dubai.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function Dubai() {
  return (
    <CityServiceTemplate
      cityName="Dubai"
      heroImage={dubaiImg}
      subtitle="Luxury marble solutions for Dubai's most prestigious projects."
      areas={[
        "Dubai Marina",
        "Downtown Dubai",
        "Business Bay",
        "JBR",
        "Palm Jumeirah",
        "Arabian Ranches",
        "Dubai Hills",
        "JLT",
        "DIFC",
      ]}
    />
  );
}