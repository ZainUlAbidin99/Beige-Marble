export interface MarbleType {
  id: string;
  name: string;
  slug: string;
  origin: string;
  country: string;
  colorTone: string;
  veining: string;
  finish: string[];
  characteristics: string[];
  recommendedUses: string[];
  image: string;
  description: string;
}

export const marbleTypes: MarbleType[] = [
  {
    id: "omani-beige",
    name: "Omani Beige Marble",
    slug: "omani-beige",
    origin: "Oman",
    country: "🇴🇲 Oman",
    colorTone: "Warm beige with subtle variations",
    veining: "Natural, flowing veins",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Exceptional durability",
      "Heat resistant",
      "Perfect for high-traffic areas",
      "Elegant natural patterns"
    ],
    recommendedUses: [
      "Kitchen Countertops",
      "Bathroom Vanity",
      "Flooring",
      "Wall Cladding",
      "Table Tops"
    ],
    image: "/src/assets/omani-beige.jpg",
    description: "Premium quality beige marble from Oman, known for its exceptional durability and elegant appearance."
  },
  {
    id: "botticino-classico",
    name: "Botticino Classico Marble",
    slug: "botticino-classico",
    origin: "Brescia, Italy",
    country: "🇮🇹 Italian Beige Marbles",
    colorTone: "Light beige with very fine grains",
    veining: "Subtle, delicate veins",
    finish: ["Polished", "Honed", "Tumbled"],
    characteristics: [
      "Very fine grain structure",
      "Uniform color distribution",
      "Classic Italian elegance",
      "Low porosity"
    ],
    recommendedUses: [
      "Flooring",
      "Wall Cladding",
      "Bathroom Applications",
      "Decorative Elements",
      "Reception Areas"
    ],
    image: "/src/assets/types/botticino-classico.jpg",
    description: "World-renowned Italian marble featuring light beige tones with very fine grains and subtle veining."
  },
  {
    id: "perlato-sicilia",
    name: "Perlato Sicilia Marble",
    slug: "perlato-sicilia",
    origin: "Sicily, Italy",
    country: "🇮🇹 Italian Beige Marbles",
    colorTone: "Creamy beige with pearl-like patterns",
    veining: "Fossil patterns and pearl-like markings",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Unique fossil inclusions",
      "Pearl-like shimmer",
      "Rich texture",
      "Natural elegance"
    ],
    recommendedUses: [
      "Feature Walls",
      "Bathroom Vanity",
      "Kitchen Backsplash",
      "Decorative Panels",
      "Luxury Interiors"
    ],
    image: "/src/assets/types/perlato-sicilia.jpg",
    description: "Distinctive Italian marble from Sicily with creamy beige tones featuring fossils and pearl-like patterns."
  },
  {
    id: "daino-reale",
    name: "Daino Reale (Breccia Sarda)",
    slug: "daino-reale",
    origin: "Sardinia, Italy",
    country: "🇮🇹 Italian Beige Marbles",
    colorTone: "Beige and brown combination",
    veining: "Wavy, dramatic veining",
    finish: ["Polished", "Honed", "Leathered"],
    characteristics: [
      "Dramatic wavy patterns",
      "Very elegant appearance",
      "Unique color combinations",
      "Statement material"
    ],
    recommendedUses: [
      "Feature Walls",
      "Luxury Bathrooms",
      "Reception Desks",
      "Statement Countertops",
      "High-end Interiors"
    ],
    image: "/src/assets/types/daino-reale.jpg",
    description: "Luxurious Italian marble with wavy beige and brown veining, perfect for creating dramatic focal points."
  },
  {
    id: "trani-fiorito",
    name: "Trani Fiorito Marble",
    slug: "trani-fiorito",
    origin: "Apulia, Italy",
    country: "🇮🇹 Italian Beige Marbles",
    colorTone: "Warm beige with uniform texture",
    veining: "Minimal, subtle veining",
    finish: ["Polished", "Honed", "Tumbled"],
    characteristics: [
      "Uniform texture",
      "Warm, inviting tone",
      "Popular for flooring",
      "Consistent quality"
    ],
    recommendedUses: [
      "Flooring",
      "Wall Tiles",
      "Outdoor Paving",
      "Commercial Spaces",
      "Staircases"
    ],
    image: "/src/assets/types/trani-fiorito.jpg",
    description: "Warm beige Italian marble with uniform texture, ideal for extensive flooring applications."
  },
  {
    id: "crema-nuova",
    name: "Crema Nuova Marble",
    slug: "crema-nuova",
    origin: "Italy",
    country: "🇮🇹 Italian Beige Marbles",
    colorTone: "Soft beige with minimal veining",
    veining: "Very subtle, minimal veins",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Modern, clean appearance",
      "Minimal veining",
      "Soft beige tone",
      "Versatile application"
    ],
    recommendedUses: [
      "Modern Kitchens",
      "Bathrooms",
      "Wall Cladding",
      "Minimalist Interiors",
      "Contemporary Designs"
    ],
    image: "/src/assets/types/crema-nuova.jpg",
    description: "Contemporary Italian marble with soft beige tones and minimal veining for modern aesthetics."
  },
  {
    id: "crema-marfil",
    name: "Crema Marfil Marble",
    slug: "crema-marfil",
    origin: "Alicante, Spain",
    country: "🇪🇸 Spanish Beige Marbles",
    colorTone: "Soft, creamy beige",
    veining: "Smooth, gentle veins",
    finish: ["Polished", "Honed", "Tumbled"],
    characteristics: [
      "World's most famous beige marble",
      "Soft, elegant tone",
      "Timeless beauty",
      "Highly versatile"
    ],
    recommendedUses: [
      "All Applications",
      "Kitchen Countertops",
      "Bathroom Vanity",
      "Flooring",
      "Wall Cladding"
    ],
    image: "/src/assets/types/crema-marfil.jpg",
    description: "The world's most renowned beige marble, featuring soft tones and smooth veins - a timeless classic."
  },
  {
    id: "marron-emperador-light",
    name: "Marron Emperador Light",
    slug: "marron-emperador-light",
    origin: "Spain",
    country: "🇪🇸 Spanish Beige Marbles",
    colorTone: "Beige-brown mix",
    veining: "Rich, luxurious veining",
    finish: ["Polished", "Honed", "Leathered"],
    characteristics: [
      "Luxurious appearance",
      "Beige-brown color mix",
      "Rich veining patterns",
      "Premium quality"
    ],
    recommendedUses: [
      "Luxury Interiors",
      "Feature Walls",
      "High-end Bathrooms",
      "Reception Areas",
      "Statement Pieces"
    ],
    image: "/src/assets/types/marron-emperador.jpg",
    description: "Luxurious Spanish marble with beige-brown tones and rich veining for upscale applications."
  },
  {
    id: "beige-levante",
    name: "Beige Levante Marble",
    slug: "beige-levante",
    origin: "Spain",
    country: "🇪🇸 Spanish Beige Marbles",
    colorTone: "Creamy, warm beige",
    veining: "Consistent, subtle patterns",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Consistent warm tone",
      "Often used in hotels",
      "Reliable quality",
      "Professional appearance"
    ],
    recommendedUses: [
      "Hotel Lobbies",
      "Commercial Flooring",
      "Bathroom Applications",
      "Wall Cladding",
      "Large Projects"
    ],
    image: "/src/assets/types/beige-levante.jpg",
    description: "Reliable Spanish marble with consistent creamy tones, favored for hospitality and commercial projects."
  },
  {
    id: "moca-cream",
    name: "Moca Cream (Turkish Cream)",
    slug: "moca-cream",
    origin: "Turkey",
    country: "🇹🇷 Turkish Beige Marbles",
    colorTone: "Soft beige with fine lines",
    veining: "Fine parallel linear veins",
    finish: ["Polished", "Honed", "Brushed", "Tumbled"],
    characteristics: [
      "Fine parallel veining",
      "Soft, elegant beige",
      "Excellent for large areas",
      "Consistent quality"
    ],
    recommendedUses: [
      "Flooring",
      "Wall Cladding",
      "Bathroom Vanity",
      "Kitchen Countertops",
      "Commercial Projects"
    ],
    image: "/src/assets/types/moca-cream.jpg",
    description: "Turkish marble with soft beige tones and distinctive fine parallel lines, ideal for extensive applications."
  },
  {
    id: "burdur-beige",
    name: "Burdur Beige Marble",
    slug: "burdur-beige",
    origin: "Burdur, Turkey",
    country: "🇹🇷 Turkish Beige Marbles",
    colorTone: "Light, consistent beige",
    veining: "Subtle, uniform patterns",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Very polished appearance",
      "Light consistent color",
      "Excellent reflectivity",
      "Premium finish"
    ],
    recommendedUses: [
      "Luxury Flooring",
      "Wall Cladding",
      "Bathrooms",
      "Reception Areas",
      "High-traffic Areas"
    ],
    image: "/src/assets/burdur-beige.jpg",
    description: "Premium Turkish marble known for its light, consistent beige color and exceptional polished finish."
  },
  {
    id: "bilecik-beige",
    name: "Bilecik Beige Marble",
    slug: "bilecik-beige",
    origin: "Bilecik, Turkey",
    country: "🇹🇷 Turkish Beige Marbles",
    colorTone: "Rich beige tone",
    veining: "Natural, flowing patterns",
    finish: ["Polished", "Honed", "Leathered"],
    characteristics: [
      "Rich color tone",
      "Excellent for large spaces",
      "Durable quality",
      "Versatile application"
    ],
    recommendedUses: [
      "Large Flooring Projects",
      "Wall Cladding",
      "Commercial Spaces",
      "Hotel Interiors",
      "Office Buildings"
    ],
    image: "/src/assets/types/botticino-classico.jpg",
    description: "Turkish marble with rich beige tones, perfect for large-scale residential and commercial projects."
  },
  {
    id: "afyon-beige",
    name: "Afyon Beige Marble",
    slug: "afyon-beige",
    origin: "Afyon, Turkey",
    country: "🇹🇷 Turkish Beige Marbles",
    colorTone: "Uniform creamy color",
    veining: "Minimal, subtle veins",
    finish: ["Polished", "Honed", "Tumbled"],
    characteristics: [
      "Classic elegance",
      "Uniform creamy color",
      "Timeless appeal",
      "Consistent quality"
    ],
    recommendedUses: [
      "Classic Interiors",
      "Flooring",
      "Bathrooms",
      "Kitchen Countertops",
      "Wall Applications"
    ],
    image: "/src/assets/types/afyon-beige.jpg",
    description: "Classic Turkish marble with uniform creamy color, offering timeless elegance for any interior."
  },
  {
    id: "sunny-beige",
    name: "Sunny Beige Marble",
    slug: "sunny-beige",
    origin: "Egypt",
    country: "🇪🇬 Egyptian Beige Marbles",
    colorTone: "Light golden-beige",
    veining: "Subtle golden veins",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Golden-beige tone",
      "Suitable for exteriors",
      "Weather resistant",
      "Warm appearance"
    ],
    recommendedUses: [
      "Exterior Cladding",
      "Facades",
      "Outdoor Applications",
      "Interior Flooring",
      "Wall Cladding"
    ],
    image: "/src/assets/types/crema-nuova.jpg",
    description: "Egyptian marble with light golden-beige tones, excellent for both exterior and interior applications."
  },
  {
    id: "galala-beige",
    name: "Galala Beige Marble",
    slug: "galala-beige",
    origin: "Egypt",
    country: "🇪🇬 Egyptian Beige Marbles",
    colorTone: "Pale beige",
    veining: "Consistent, minimal veins",
    finish: ["Polished", "Honed", "Tumbled"],
    characteristics: [
      "Cost-effective option",
      "Consistent color",
      "Reliable quality",
      "Good value"
    ],
    recommendedUses: [
      "Budget-friendly Projects",
      "Flooring",
      "Wall Tiles",
      "Commercial Spaces",
      "Large Areas"
    ],
    image: "/src/assets/types/galala-beige.jpg",
    description: "Cost-effective Egyptian marble with pale beige tones, offering consistent quality at competitive prices."
  },
  {
    id: "silvia-beige",
    name: "Silvia Beige Marble",
    slug: "silvia-beige",
    origin: "Egypt",
    country: "🇪🇬 Egyptian Beige Marbles",
    colorTone: "Sandy beige tone",
    veining: "Soft, natural veins",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Natural sandy appearance",
      "Soft veining",
      "Warm feel",
      "Versatile use"
    ],
    recommendedUses: [
      "Residential Interiors",
      "Bathrooms",
      "Flooring",
      "Wall Cladding",
      "Natural Designs"
    ],
    image: "/src/assets/types/beige-levante.jpg",
    description: "Egyptian marble with sandy beige tones and soft natural veining for warm, inviting interiors."
  },
  {
    id: "persian-silk-beige",
    name: "Persian Silk Beige Marble",
    slug: "persian-silk-beige",
    origin: "Iran",
    country: "🇮🇷 Iranian Beige Marbles",
    colorTone: "Light cream",
    veining: "Silk-like linear veins",
    finish: ["Polished", "Honed", "Leathered"],
    characteristics: [
      "Unique silk-like veining",
      "Light cream color",
      "Luxurious appearance",
      "Distinctive patterns"
    ],
    recommendedUses: [
      "Luxury Interiors",
      "Feature Walls",
      "Bathroom Vanity",
      "High-end Projects",
      "Statement Pieces"
    ],
    image: "/src/assets/types/persian-silk.jpg",
    description: "Exquisite Iranian marble with light cream tones and distinctive silk-like linear veining patterns."
  },
  {
    id: "crema-valencia",
    name: "Crema Valencia Marble",
    slug: "crema-valencia",
    origin: "Iran",
    country: "🇮🇷 Iranian Beige Marbles",
    colorTone: "Beige base with golden-brown veins",
    veining: "Golden and brown veining",
    finish: ["Polished", "Honed", "Brushed"],
    characteristics: [
      "Rich color combination",
      "Golden-brown veins",
      "Warm appearance",
      "Elegant patterns"
    ],
    recommendedUses: [
      "Kitchen Countertops",
      "Bathroom Applications",
      "Feature Walls",
      "Flooring",
      "Decorative Elements"
    ],
    image: "/src/assets/types/marron-emperador.jpg",
    description: "Iranian marble featuring beige base with rich golden and brown veining for warm, elegant interiors."
  },
  {
    id: "moca-cream-limestone",
    name: "Moca Cream Limestone",
    slug: "moca-cream-limestone",
    origin: "Portugal",
    country: "🇵🇹 Portuguese Beige Marbles",
    colorTone: "Soft cream beige",
    veining: "Fine, consistent patterns",
    finish: ["Polished", "Honed", "Tumbled", "Brushed"],
    characteristics: [
      "Premium limestone quality",
      "Soft cream appearance",
      "Excellent durability",
      "European craftsmanship"
    ],
    recommendedUses: [
      "European-style Interiors",
      "Flooring",
      "Wall Cladding",
      "Bathrooms",
      "Classic Designs"
    ],
    image: "/src/assets/types/moca-cream.jpg",
    description: "Premium Portuguese limestone with soft cream beige tones, combining European quality with natural beauty."
  }
];

export const getMarbleTypeBySlug = (slug: string): MarbleType | undefined => {
  return marbleTypes.find(type => type.slug === slug);
};

export const getMarbleTypesByCountry = (country: string): MarbleType[] => {
  return marbleTypes.filter(type => type.country === country);
};

export const getAllCountries = (): string[] => {
  return Array.from(new Set(marbleTypes.map(type => type.country)));
};
