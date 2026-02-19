import { useState, useEffect } from 'react';
import storageService from '../services/storageService';
import { translations } from '../i18n/translations';

const LANGUAGE_KEY = 'termmap_language';

/**
 * useLanguage Hook
 * Provides language state and translation function
 */
const useLanguage = () => {
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLanguage();
  }, []);

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const loadLanguage = async () => {
    setLoading(true);
    const savedLanguage = await storageService.getItem(LANGUAGE_KEY);
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
    setLoading(false);
  };

  const changeLanguage = async (newLanguage) => {
    if (newLanguage !== 'en' && newLanguage !== 'ar') {
      console.error('Invalid language. Must be "en" or "ar"');
      return;
    }
    setLanguage(newLanguage);
    await storageService.setItem(LANGUAGE_KEY, newLanguage);
  };

  const t = (key) => {
    const currentTranslations = translations[language] || translations.en;
    return currentTranslations[key] || key;
  };

  return {
    language,
    loading,
    changeLanguage,
    t,
    isRTL: language === 'ar'
  };
};

export default useLanguage;
