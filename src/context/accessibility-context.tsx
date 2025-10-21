
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';

type AccessibilityTheme = 'default' | 'protanopia' | 'deuteranopia' | 'tritanopia';

interface AccessibilityContextType {
  accessibilityTheme: AccessibilityTheme;
  setAccessibilityTheme: (theme: AccessibilityTheme) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [storedTheme, setStoredTheme] = useLocalStorage<AccessibilityTheme>('accessibility-theme', 'default');
  const [theme, setTheme] = useState<AccessibilityTheme>(storedTheme);

  useEffect(() => {
    setTheme(storedTheme);
  }, [storedTheme]);

  useEffect(() => {
    document.body.classList.remove('theme-protanopia', 'theme-deuteranopia', 'theme-tritanopia');
    if (theme !== 'default') {
      document.body.classList.add(`theme-${theme}`);
    }
  }, [theme]);

  const setAccessibilityTheme = (newTheme: AccessibilityTheme) => {
    setStoredTheme(newTheme);
    setTheme(newTheme);
  };

  return (
    <AccessibilityContext.Provider value={{ accessibilityTheme: theme, setAccessibilityTheme }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
