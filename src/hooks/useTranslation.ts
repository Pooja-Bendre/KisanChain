import { useAppStore } from '@/lib/store';
import { translations, TranslationKeys } from '@/lib/translations';

export const useTranslation = () => {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  const t = translations[language] as TranslationKeys;

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return {
    t,
    language,
    setLanguage,
    toggleLanguage,
  };
};
