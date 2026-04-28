import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { languages } from '@/i18n/config';
import { Globe } from 'lucide-react';

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLanguageChange = (langCode: string) => {
    const currentLang = i18n.language;
    const lang = languages.find(l => l.code === langCode);
    
    if (lang) {
      i18n.changeLanguage(langCode);
      document.documentElement.dir = lang.dir;
      document.documentElement.lang = langCode;
      
      // Update URL
      const currentPath = location.pathname;
      let newPath = currentPath;
      
      // Remove current language prefix if exists
      const langPattern = new RegExp(`^/(${languages.map(l => l.code).join('|')})`);
      newPath = currentPath.replace(langPattern, '');
      
      // Add new language prefix (except for English)
      if (langCode !== 'en') {
        newPath = `/${langCode}${newPath || '/'}`;
      } else {
        newPath = newPath || '/';
      }
      
      navigate(newPath);
    }
  };

  return (
    <Select value={i18n.language} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-[140px] bg-background">
        <Globe className="w-4 h-4 mr-2" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-background z-[100]">
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code}>
            {lang.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
