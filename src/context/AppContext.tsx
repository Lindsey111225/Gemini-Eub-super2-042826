import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState } from '../types';

interface AppContextType extends AppState {
  setLanguage: (lang: 'EN' | 'ZH') => void;
  setTheme: (theme: string) => void;
  toggleDark: () => void;
  triggerEffect: (effect: string) => void;
  activeEffect: string | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<'EN' | 'ZH'>('ZH');
  const [theme, setTheme] = useState<string>('Editorial');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [activeEffect, setActiveEffect] = useState<string | null>(null);

  const triggerEffect = (effect: string) => {
    setActiveEffect(effect);
    setTimeout(() => setActiveEffect(null), 3000);
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, setTheme, isDark, toggleDark: () => setIsDark(!isDark), triggerEffect, activeEffect }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
