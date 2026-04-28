import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t, i18n } = useTranslation();
  
  const getLocalizedPath = (path: string) => {
    const lang = i18n.language;
    return lang !== 'en' ? `/${lang}${path}` : path;
  };

  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Beige Marble</h3>
            <p className="text-sm text-primary-foreground/80">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <div className="flex flex-col gap-2">
              <Link to={getLocalizedPath("/about")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.aboutUs')}
              </Link>
              <Link to={getLocalizedPath("/products")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('nav.products')}
              </Link>
              <Link to={getLocalizedPath("/gallery")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('nav.gallery')}
              </Link>
              <Link to={getLocalizedPath("/pricing")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('nav.pricing')}
              </Link>
              <Link to={getLocalizedPath("/privacy-policy")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.privacyPolicy')}
              </Link>
              <Link to={getLocalizedPath("/terms-conditions")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.termsConditions')}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('footer.marbleTypes')}</h4>
            <div className="flex flex-col gap-2">
              <Link to={getLocalizedPath("/types/omani-beige")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.omaniBeige')}
              </Link>
              <Link to={getLocalizedPath("/types/burdur-beige")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.burdurBeige')}
              </Link>
              <Link to={getLocalizedPath("/types/armani-beige")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.armaniBeige')}
              </Link>
              <Link to={getLocalizedPath("/types/diana-beige")} className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                {t('footer.dianaBeige')}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('footer.contactUs')}</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <span>{t('footer.phone')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <span>{t('footer.email')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                <span>{t('footer.location')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
