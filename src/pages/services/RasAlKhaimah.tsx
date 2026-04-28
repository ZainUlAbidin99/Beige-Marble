import rasAlKhaimahImg from "@/assets/states/ras-al-khaimah.jpg";
import CityServiceTemplate from "./CityServiceTemplate";

export default function RasAlKhaimah() {
  return (
    <CityServiceTemplate
      cityName="Ras Al Khaimah"
      cityShortName="RAK"
      heroImage={rasAlKhaimahImg}
      subtitle="Comprehensive marble solutions across Ras Al Khaimah."
      areas={[
        "Al Nakheel",
        "Al Hamra",
        "Mina Al Arab",
        "Dafan Al Nakheel",
        "Al Marjan Island",
        "Julfar",
        "Al Jazirah",
        "Khuzam",
        "Al Qusaidat",
      ]}
    />
  );
}