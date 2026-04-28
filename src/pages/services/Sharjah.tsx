import sharjahImg from "@/assets/states/sharjah.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function Sharjah() {
  return (
    <CityServiceTemplate
      cityName="Sharjah"
      heroImage={sharjahImg}
      subtitle="Quality marble installations across the cultural capital."
      areas={[
        "Al Nahda",
        "Al Majaz",
        "Al Qasimia",
        "Muwaileh",
        "Al Khan",
        "Rolla",
        "Al Taawun",
        "Halwan",
        "University City",
      ]}
    />
  );
}