import abuDhabiImg from "@/assets/states/abu-dhabi.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function AbuDhabi() {
  return (
    <CityServiceTemplate
      cityName="Abu Dhabi"
      heroImage={abuDhabiImg}
      subtitle="Complete marble solutions for residential and commercial projects in the capital."
      areas={[
        "Al Ain",
        "Mohamed Bin Zayed City",
        "Khalifa City",
        "Al Raha",
        "Yas Island",
        "Saadiyat Island",
        "Al Reef",
        "Al Shamkha",
        "Masdar City",
      ]}
    />
  );
}