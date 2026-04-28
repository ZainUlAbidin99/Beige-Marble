import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { languages } from '@/i18n/config';

interface LanguageSEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
}

export default function LanguageSEO({ 
  title, 
  description, 
  keywords,
  image = '/hero-marble.jpg',
  type = 'website'
}: LanguageSEOProps) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const currentLang = i18n.language;
  
  const baseUrl = window.location.origin;
  const currentPath = location.pathname;
  
  // Generate alternate links for all languages
  const alternateLinks = languages.map(lang => {
    let path = currentPath;
    // Remove current language prefix if exists
    const langPattern = new RegExp(`^/(${languages.map(l => l.code).join('|')})`);
    path = path.replace(langPattern, '');
    
    // Add language prefix for non-English
    if (lang.code !== 'en') {
      path = `/${lang.code}${path || '/'}`;
    } else {
      path = path || '/';
    }
    
    return {
      lang: lang.code,
      url: `${baseUrl}${path}`
    };
  });

  const currentUrl = baseUrl + currentPath;
  const fullTitle = title ? `${title} | Beige Marble` : 'Beige Marble - Premium Quality Marble Supplier';

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <html lang={currentLang} dir={languages.find(l => l.code === currentLang)?.dir || 'ltr'} />
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />
      
      {/* Alternate Language Links */}
      {alternateLinks.map(link => (
        <link key={link.lang} rel="alternate" hrefLang={link.lang} href={link.url} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/`} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={`${baseUrl}${image}`} />
      <meta property="og:locale" content={currentLang} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={currentUrl} />
      <meta property="twitter:title" content={fullTitle} />
      {description && <meta property="twitter:description" content={description} />}
      <meta property="twitter:image" content={`${baseUrl}${image}`} />
      
      {/* Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#8B7355" />
    </Helmet>
  );
}
