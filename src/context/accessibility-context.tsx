
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';

type AccessibilityTheme = 'default' | 'protanopia' | 'deuteranopia' | 'tritanopia';

interface AccessibilityContextType {
  accessibilityTheme: AccessibilityTheme;
  setAccessibilityTheme: (theme: AccessibilityTheme) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  reduceMotion: boolean;
  setReduceMotion: (enabled: boolean) => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [storedTheme, setStoredTheme] = useLocalStorage<AccessibilityTheme>('accessibility-theme', 'default');
  const [storedFontSize, setStoredFontSize] = useLocalStorage<number>('font-size', 100);
  const [storedReduceMotion, setStoredReduceMotion] = useLocalStorage<boolean>('reduce-motion', false);
  const [storedPrimaryColor, setStoredPrimaryColor] = useLocalStorage<string>('primary-color', '217 91% 60%');
  const [storedAccentColor, setStoredAccentColor] = useLocalStorage<string>('accent-color', '30 95% 60%');
  
  const [theme, setTheme] = useState<AccessibilityTheme>(storedTheme);
  const [fontSize, setFontSizeState] = useState<number>(storedFontSize);
  const [reduceMotion, setReduceMotionState] = useState<boolean>(storedReduceMotion);
  const [primaryColor, setPrimaryColorState] = useState<string>(storedPrimaryColor);
  const [accentColor, setAccentColorState] = useState<string>(storedAccentColor);

  useEffect(() => {
    setTheme(storedTheme);
    setFontSizeState(storedFontSize);
    setReduceMotionState(storedReduceMotion);
    setPrimaryColorState(storedPrimaryColor);
    setAccentColorState(storedAccentColor);
  }, [storedTheme, storedFontSize, storedReduceMotion, storedPrimaryColor, storedAccentColor]);

  useEffect(() => {
    const root = document.documentElement;
    // Colorblind themes
    document.body.classList.remove('theme-protanopia', 'theme-deuteranopia', 'theme-tritanopia');
    if (theme !== 'default') {
      document.body.classList.add(`theme-${theme}`);
    }

    // Font size
    root.style.setProperty('--font-size-multiplier', `${fontSize / 100}`);

    // Reduce motion
    if (reduceMotion) {
      document.body.classList.add('reduce-motion-enabled');
    } else {
      document.body.classList.remove('reduce-motion-enabled');
    }

    // Custom Colors
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--accent', accentColor);

  }, [theme, fontSize, reduceMotion, primaryColor, accentColor]);

  const setAccessibilityTheme = (newTheme: AccessibilityTheme) => {
    setStoredTheme(newTheme);
    setTheme(newTheme);
  };
  
  const setFontSize = (newSize: number) => {
    setStoredFontSize(newSize);
    setFontSizeState(newSize);
  };

  const setReduceMotion = (enabled: boolean) => {
    setStoredReduceMotion(enabled);
    setReduceMotionState(enabled);
  };

  const setPrimaryColor = (color: string) => {
    setStoredPrimaryColor(color);
    setPrimaryColorState(color);
  };

  const setAccentColor = (color: string) => {
    setStoredAccentColor(color);
    setAccentColorState(color);
  }


  return (
    <AccessibilityContext.Provider value={{ 
      accessibilityTheme: theme, 
      setAccessibilityTheme,
      fontSize,
      setFontSize,
      reduceMotion,
      setReduceMotion,
      primaryColor,
      setPrimaryColor,
      accentColor,
      setAccentColor
    }}>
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
