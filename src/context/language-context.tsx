"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';

import en from '@/locales/en.json';
import ptBR from '@/locales/pt-br.json';
import ptPT from '@/locales/pt-pt.json';
import es from '@/locales/es.json';
import de from '@/locales/de.json';
import zh from '@/locales/zh.json';
import ja from '@/locales/ja.json';
import ko from '@/locales/ko.json';
import ru from '@/locales/ru.json';
import th from '@/locales/th.json';

type Language = 'en' | 'pt-br' | 'pt-pt' | 'es' | 'de' | 'zh' | 'ja' | 'ko' | 'ru' | 'th';

const translations: Record<Language, any> = {
  en,
  'pt-br': ptBR,
  'pt-pt': ptPT,
  es,
  de,
  zh,
  ja,
  ko,
  ru,
  th,
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [storedLanguage, setStoredLanguage] = useLocalStorage<Language>('language', 'en');
  const [language, setLanguageState] = useState<Language>(storedLanguage);

  useEffect(() => {
    setLanguageState(storedLanguage);
  }, [storedLanguage]);

  const setLanguage = (lang: Language) => {
    setStoredLanguage(lang);
    setLanguageState(lang);
  };

  const t = useCallback((key: string, params?: Record<string, string | number>) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }
    
    if (typeof value === 'string' && params) {
        return Object.entries(params).reduce((acc, [paramKey, paramValue]) => {
            return acc.replace(`{${paramKey}}`, String(paramValue));
        }, value);
    }
    
    return typeof value === 'string' ? value : key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
