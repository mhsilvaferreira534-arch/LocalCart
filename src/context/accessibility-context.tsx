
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
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [storedTheme, setStoredTheme] = useLocalStorage<AccessibilityTheme>('accessibility-theme', 'default');
  const [storedFontSize, setStoredFontSize] = useLocalStorage<number>('font-size', 100);
  const [storedReduceMotion, setStoredReduceMotion] = useLocalStorage<boolean>('reduce-motion', false);
  
  const [theme, setTheme] = useState<AccessibilityTheme>(storedTheme);
  const [fontSize, setFontSizeState] = useState<number>(storedFontSize);
  const [reduceMotion, setReduceMotionState] = useState<boolean>(storedReduceMotion);

  useEffect(() => {
    setTheme(storedTheme);
  }, [storedTheme]);
  
  useEffect(() => {
    setFontSizeState(storedFontSize);
  }, [storedFontSize]);

  useEffect(() => {
    setReduceMotionState(storedReduceMotion);
  }, [storedReduceMotion]);

  useEffect(() => {
    // Colorblind themes
    document.body.classList.remove('theme-protanopia', 'theme-deuteranopia', 'theme-tritanopia');
    if (theme !== 'default') {
      document.body.classList.add(`theme-${theme}`);
    }

    // Font size
    document.documentElement.style.setProperty('--font-size-multiplier', `${fontSize / 100}`);

    // Reduce motion
    if (reduceMotion) {
      document.body.classList.add('reduce-motion-enabled');
    } else {
      document.body.classList.remove('reduce-motion-enabled');
    }
  }, [theme, fontSize, reduceMotion]);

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


  return (
    <AccessibilityContext.Provider value={{ 
      accessibilityTheme: theme, 
      setAccessibilityTheme,
      fontSize,
      setFontSize,
      reduceMotion,
      setReduceMotion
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
