import cremaMarfilImg from "@/assets/types/crema-marfil.jpg";
import TypeDetailTemplate from "./TypeDetailTemplate";

export default function CremaMarfil() {
  return (
    <TypeDetailTemplate
      slug="crema-marfil"
      fallbackTitle="Crema Marfil Marble"
      fallbackDescription="Crema Marfil is one of the world's most famous beige marbles, known for its soft elegant tones and timeless natural beauty."
      fallbackImage={cremaMarfilImg}
    />
  );
}