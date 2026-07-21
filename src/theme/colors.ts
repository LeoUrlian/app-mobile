export const lightColors = {
  background: '#FFFFFF',
  foreground: '#0A0A0A',

  card: '#FFFFFF',

  primary: '#171717',
  primaryForeground: '#FAFAFA',

  secondary: '#F5F5F5',
  secondaryForeground: '#171717',

  muted: '#F5F5F5',
  mutedForeground: '#737373',

  border: '#E5E5E5',

  destructive: '#E7000B',

  accent: '#F7F7F7',
  accentForeground: '#343434',
};

export const darkColors = {
  background: '#0A0A0A',
  foreground: '#FAFAFA',

  card: '#171717',

  primary: '#FFF5F5',
  primaryForeground: '#171717',

  secondary: '#262626',
  secondaryForeground: '#FAFAFA',

  muted: '#262626',
  mutedForeground: '#A1A1A1',

  border: '#2E2E2E',

  destructive: '#FF6467',

  accent: '#262626',
  accentForeground: '#FAFAFA',
};

export const brandColors = {
  pink: '#E8618C',
  pinkDark: '#D94F7A',
  pinkLight: '#F5A0B8',
  blue: '#3B82F6',
};

export const themes = {
  light: lightColors,
  dark: darkColors,
};

export type AppColors = typeof lightColors;

export type ThemeMode = keyof typeof themes;
