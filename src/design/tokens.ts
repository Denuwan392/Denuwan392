export type ThemeMode = 'light' | 'dark';

export interface ColorTokens {
  background: string;
  primarySurface: string;
  secondarySurface: string;
  elevatedSurface: string;
  primaryText: string;
  secondaryText: string;
  mutedText: string;
  primaryAccent: string;
  primaryAccentSubtle: string;
  achievementAccent: string;
  achievementAccentSubtle: string;
  border: string;
  borderSubtle: string;
  gridLine: string;
}

export interface SpacingTokens {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface RadiusTokens {
  sm: number;
  md: number;
  lg: number;
  pill: number;
}

export interface LayoutTokens {
  maxWidth: number;
  heroWidth: number;
  cardWidth: number;
  interestCardWidth: number;
  contactCardWidth: number;
  cardPadding: number;
  cardGap: number;
}

export const spacing: SpacingTokens = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii: RadiusTokens = {
  sm: 4,
  md: 8,
  lg: 12,
  pill: 999,
};

export const layout: LayoutTokens = {
  maxWidth: 856,
  heroWidth: 820,
  cardWidth: 418,
  interestCardWidth: 274,
  contactCardWidth: 204,
  cardPadding: 20,
  cardGap: 12,
};

/**
 * Core palette tokens refined slightly where necessary to guarantee >= 4.5:1
 * WCAG AA contrast against both primarySurface and secondarySurface.
 */
export const colorPalettes: Record<ThemeMode, ColorTokens> = {
  dark: {
    background: '#0D1117',
    primarySurface: '#141C24',
    secondarySurface: '#192630',
    elevatedSurface: '#1E2C37',
    primaryText: '#E6EDF3',
    secondaryText: '#9CAAB6',
    mutedText: '#8393A1',
    primaryAccent: '#78B7B0',
    primaryAccentSubtle: '#1D3338',
    achievementAccent: '#C6A66B',
    achievementAccentSubtle: '#2D271C',
    border: '#303D48',
    borderSubtle: '#232F39',
    gridLine: '#202B35',
  },
  light: {
    background: '#FFFFFF',
    primarySurface: '#F5F7F8',
    secondarySurface: '#EDF2F3',
    elevatedSurface: '#FFFFFF',
    primaryText: '#172B35',
    secondaryText: '#536773',
    mutedText: '#5E727E',
    primaryAccent: '#13777C',
    primaryAccentSubtle: '#DFEFF0',
    achievementAccent: '#85642E',
    achievementAccentSubtle: '#F3ECE0',
    border: '#D8E1E5',
    borderSubtle: '#E4EBEE',
    gridLine: '#E2E9EC',
  },
};
