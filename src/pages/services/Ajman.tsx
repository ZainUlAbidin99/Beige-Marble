import ajmanImg from "@/assets/states/ajman.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function Ajman() {
  return (
    <CityServiceTemplate
      cityName="Ajman"
      heroImage={ajmanImg}
      subtitle="Expert marble services for Ajman's residential and commercial spaces."
      areas={[
        "Al Nuaimiya",
        "Al Rashidiya",
        "Al Hamidiya",
        "Al Bustan",
        "Al Rawda",
        "Ajman Corniche",
        "Al Zorah",
        "Emirates City",
        "Al Yasmeen",
      ]}
    />
  );
}