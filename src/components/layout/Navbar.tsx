import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();
  
  const getLocalizedPath = (path: string) => {
    const lang = i18n.language;
    return lang !== 'en' ? `/${lang}${path}` : path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-[var(--shadow-card)]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-primary">
            Beige Marble
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to={getLocalizedPath("/")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.home')}
            </Link>
            <Link to={getLocalizedPath("/about")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.about')}
            </Link>
            <Link to={getLocalizedPath("/types")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.types')}
            </Link>
            <Link to={getLocalizedPath("/services")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.services')}
            </Link>
            <Link to={getLocalizedPath("/products")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.products')}
            </Link>
            <Link to={getLocalizedPath("/applications")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.applications')}
            </Link>
            <Link to={getLocalizedPath("/gallery")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.gallery')}
            </Link>
            <Link to={getLocalizedPath("/pricing")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.pricing')}
            </Link>
            <Link to={getLocalizedPath("/contact")} className="text-sm text-foreground hover:text-accent transition-colors">
              {t('nav.contact')}
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <LanguageSelector />
            <Button variant="premium" size="sm">
              {t('nav.getQuote')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link to={getLocalizedPath("/")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.home')}
              </Link>
              <Link to={getLocalizedPath("/about")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.about')}
              </Link>
              <Link to={getLocalizedPath("/types")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.types')}
              </Link>
              <Link to={getLocalizedPath("/services")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.services')}
              </Link>
              <Link to={getLocalizedPath("/products")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.products')}
              </Link>
              <Link to={getLocalizedPath("/applications")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.applications')}
              </Link>
              <Link to={getLocalizedPath("/gallery")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.gallery')}
              </Link>
              <Link to={getLocalizedPath("/pricing")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.pricing')}
              </Link>
              <Link to={getLocalizedPath("/contact")} className="text-sm text-foreground hover:text-accent transition-colors">
                {t('nav.contact')}
              </Link>
              <LanguageSelector />
              <Button variant="premium" size="sm" className="w-full">
                {t('nav.getQuote')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
