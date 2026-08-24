import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Language } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
  formatNumber: (value: number | string) => string;
  formatCurrency: (amount: number | string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const BENGALI_DIGITS: { [key: string]: string } = {
  '0': '০',
  '1': '১',
  '2': '২',
  '3': '৩',
  '4': '৪',
  '5': '৫',
  '6': '৬',
  '7': '৭',
  '8': '৮',
  '9': '৯',
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('admission_portal_lang');
    return (saved === 'en' || saved === 'bn') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('admission_portal_lang', lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const formatNumber = (value: number | string): string => {
    if (value === undefined || value === null) return '';
    const str = typeof value === 'number' ? value.toLocaleString('en-IN') : String(value);
    if (language === 'bn') {
      return str.replace(/[0-9]/g, (w) => BENGALI_DIGITS[w] || w);
    }
    return str;
  };

  const formatCurrency = (amount: number | string): string => {
    if (amount === undefined || amount === null) return '';
    if (typeof amount === 'string' && (amount.includes('Cr') || amount.includes('Lakh'))) {
      if (language === 'bn') {
        return amount
          .replace('₹', '৳ ')
          .replace('Cr', ' কোটি')
          .replace('Lakh', ' লাখ')
          .replace(/[0-9]/g, (w) => BENGALI_DIGITS[w] || w);
      }
      return amount;
    }
    const num = Number(amount);
    if (isNaN(num)) return String(amount);

    if (num >= 10000000) {
      const cr = (num / 10000000).toFixed(1);
      if (language === 'bn') {
        return `₹${cr.replace(/[0-9]/g, (w) => BENGALI_DIGITS[w] || w)} কোটি`;
      }
      return `₹${cr} Cr`;
    }
    if (num >= 100000) {
      const lakh = (num / 100000).toFixed(1);
      if (language === 'bn') {
        return `₹${lakh.replace(/[0-9]/g, (w) => BENGALI_DIGITS[w] || w)} লাখ`;
      }
      return `₹${lakh} Lakh`;
    }
    const formatted = num.toLocaleString('en-IN');
    if (language === 'bn') {
      return `₹${formatted.replace(/[0-9]/g, (w) => BENGALI_DIGITS[w] || w)}`;
    }
    return `₹${formatted}`;
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    formatNumber,
    formatCurrency,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
