import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

import { AppColors, darkColors, lightColors } from '@/theme';
import { ThemeContextData, ThemeMode } from '@/types';
import { useColorScheme } from 'nativewind';

const THEME_KEY = '@app:theme';

const ThemeContext = createContext<ThemeContextData | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { setColorScheme } = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('light');
  const colors: AppColors = mode === 'dark' ? darkColors : lightColors;

  useEffect(() => {
    async function loadTheme() {
      const savedTheme = await AsyncStorage.getItem(THEME_KEY);

      if (savedTheme === 'light' || savedTheme === 'dark') {
        setMode(savedTheme);
        setColorScheme(savedTheme);
      }
    }

    loadTheme();
  }, [setColorScheme]);

  async function toggleTheme() {
    const nextTheme: ThemeMode = mode === 'light' ? 'dark' : 'light';

    setMode(nextTheme);
    setColorScheme(nextTheme);

    await AsyncStorage.setItem(THEME_KEY, nextTheme);
  }

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isDark: mode === 'dark',
        colors,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }

  return context;
}
