import fujairahImg from "@/assets/states/fujairah.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function Fujairah() {
  return (
    <CityServiceTemplate
      cityName="Fujairah"
      heroImage={fujairahImg}
      subtitle="Professional marble services for Fujairah's unique architectural projects."
      areas={[
        "Dibba",
        "Khor Fakkan",
        "Kalba",
        "Al Faseel",
        "Madhab",
        "Sakamkam",
        "Al Aqah",
        "Mirbah",
        "Qidfa",
      ]}
    />
  );
}