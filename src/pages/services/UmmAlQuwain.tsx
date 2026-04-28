import ummAlQuwainImg from "@/assets/states/umm-al-quwain.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function UmmAlQuwain() {
  return (
    <CityServiceTemplate
      cityName="Umm Al Quwain"
      cityShortName="UAQ"
      heroImage={ummAlQuwainImg}
      subtitle="Complete marble solutions for Umm Al Quwain projects."
      areas={[
        "Old Town",
        "Al Raas",
        "Al Salamah",
        "Falaj Al Mualla",
        "Al Raudah",
        "UAQ Marina",
        "Al Dar",
        "Al Sinniyah",
        "Al Khor",
      ]}
    />
  );
}