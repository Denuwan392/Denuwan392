import { colorPalettes, type ColorTokens, type ThemeMode } from './tokens.js';

export { colorPalettes, type ColorTokens, type ThemeMode };

export interface Theme {
  mode: ThemeMode;
  colors: ColorTokens;
}

export const themes: Record<ThemeMode, Theme> = {
  light: {
    mode: 'light',
    colors: colorPalettes.light,
  },
  dark: {
    mode: 'dark',
    colors: colorPalettes.dark,
  },
};

export function getTheme(mode: ThemeMode): Theme {
  return themes[mode];
}

export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark'] as const;
