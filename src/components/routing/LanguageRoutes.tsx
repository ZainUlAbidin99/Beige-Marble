import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { languages } from "@/i18n/config";

import Index from "@/pages/Index";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Applications from "@/pages/Applications";
import Pricing from "@/pages/Pricing";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import Types from "@/pages/Types";
import NotFound from "@/pages/NotFound";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsConditions from "@/pages/TermsConditions";
import Services from "@/pages/Services";

import OmaniBeige from "@/pages/types/OmaniBeige";
import CremaMarfil from "@/pages/types/CremaMarfil";

import KitchenCountertops from "@/pages/applications/KitchenCountertops";
import BathroomVanity from "@/pages/applications/BathroomVanity";
import Flooring from "@/pages/applications/Flooring";

import AbuDhabi from "@/pages/services/AbuDhabi";
import Dubai from "@/pages/services/Dubai";
import Sharjah from "@/pages/services/Sharjah";
import Ajman from "@/pages/services/Ajman";
import RasAlKhaimah from "@/pages/services/RasAlKhaimah";
import Fujairah from "@/pages/services/Fujairah";
import UmmAlQuwain from "@/pages/services/UmmAlQuwain";

import MaterialSupply from "@/pages/services/MaterialSupply";
import Fabrication from "@/pages/services/Fabrication";
import Delivery from "@/pages/services/Delivery";
import Installation from "@/pages/services/Installation";
import Consultation from "@/pages/services/Consultation";
import Showroom from "@/pages/services/Showroom";

import TypeDetail from "@/pages/TypeDetail";
import ApplicationDetail from "@/pages/ApplicationDetail";
import ServiceDetail from "@/pages/ServiceDetail";

type LanguageWrapperProps = {
  forcedLang?: string;
};

function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Index />} />

      <Route path="about" element={<About />} />

      <Route path="products" element={<Products />} />
      <Route path="product/:id" element={<ProductDetail />} />

      <Route path="applications" element={<Applications />} />

      {/* Old static application pages kept */}
      <Route path="applications/kitchen-countertops" element={<KitchenCountertops />} />
      <Route path="applications/bathroom-vanity" element={<BathroomVanity />} />
      <Route path="applications/flooring" element={<Flooring />} />

      {/* New database dynamic application pages */}
      <Route path="applications/:slug" element={<ApplicationDetail />} />

      <Route path="pricing" element={<Pricing />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="contact" element={<Contact />} />

      <Route path="types" element={<Types />} />

      {/* Old static type pages kept */}
      <Route path="types/omani-beige" element={<OmaniBeige />} />
      <Route path="types/crema-marfil" element={<CremaMarfil />} />

      {/* New database dynamic type pages */}
      <Route path="types/:slug" element={<TypeDetail />} />

      <Route path="services" element={<Services />} />

      {/* Old static city/service pages kept */}
      <Route path="services/abu-dhabi" element={<AbuDhabi />} />
      <Route path="services/dubai" element={<Dubai />} />
      <Route path="services/sharjah" element={<Sharjah />} />
      <Route path="services/ajman" element={<Ajman />} />
      <Route path="services/ras-al-khaimah" element={<RasAlKhaimah />} />
      <Route path="services/fujairah" element={<Fujairah />} />
      <Route path="services/umm-al-quwain" element={<UmmAlQuwain />} />

      <Route path="services/material-supply" element={<MaterialSupply />} />
      <Route path="services/fabrication" element={<Fabrication />} />
      <Route path="services/delivery" element={<Delivery />} />
      <Route path="services/installation" element={<Installation />} />
      <Route path="services/consultation" element={<Consultation />} />
      <Route path="services/showroom" element={<Showroom />} />

      {/* New database dynamic service pages */}
      <Route path="services/:slug" element={<ServiceDetail />} />

      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms-conditions" element={<TermsConditions />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function LanguageWrapper({ forcedLang }: LanguageWrapperProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = forcedLang || "en";
    const language = languages.find((l) => l.code === lang);

    i18n.changeLanguage(lang);
    document.documentElement.dir = language?.dir || "ltr";
    document.documentElement.lang = lang;
  }, [forcedLang, i18n]);

  return <AppRoutes />;
}

export default function LanguageRoutes() {
  return (
    <Routes>
      {/* Only real language codes are allowed as language-prefixed routes */}
      {languages.map((language) => (
        <Route
          key={language.code}
          path={`/${language.code}/*`}
          element={<LanguageWrapper forcedLang={language.code} />}
        />
      ))}

      {/* Normal English routes without prefix */}
      <Route path="/*" element={<LanguageWrapper />} />
    </Routes>
  );
}