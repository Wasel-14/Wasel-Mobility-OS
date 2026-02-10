import { useLanguage } from '../../contexts/LanguageContext';

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: string): string => {
    // Simple translation function
    // In a real app, this would look up translations from a translations object
    return key;
  };

  return { t, language };
}
