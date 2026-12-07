export interface TypeStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing?: number;
}

/**
 * System-native font stacks that require zero external font downloads and
 * render cleanly inside GitHub's SVG image sandbox across macOS, Linux, and Windows.
 */
export const FONT_FAMILIES = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
} as const;

export const typography = {
  heroEyebrow: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 16,
    letterSpacing: 1.8,
  },
  heroTitle: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 38,
    fontWeight: 600,
    lineHeight: 44,
    letterSpacing: -0.6,
  },
  heroSubtitle: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 18,
    fontWeight: 400,
    lineHeight: 26,
  },
  heroMeta: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 12.5,
    fontWeight: 500,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  sectionNumber: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 16,
    letterSpacing: 1.4,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 20,
    fontWeight: 600,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 13.5,
    fontWeight: 400,
    lineHeight: 19,
  },
  cardId: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 11,
    fontWeight: 600,
    lineHeight: 14,
    letterSpacing: 0.8,
  },
  cardMeta: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 11,
    fontWeight: 500,
    lineHeight: 15,
  },
  cardTitle: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 16.5,
    fontWeight: 600,
    lineHeight: 22,
    letterSpacing: -0.15,
  },
  cardBody: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 13.2,
    fontWeight: 400,
    lineHeight: 19,
  },
  tag: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 10.5,
    fontWeight: 500,
    lineHeight: 14,
  },
  metricValue: {
    fontFamily: FONT_FAMILIES.mono,
    fontSize: 22,
    fontWeight: 600,
    lineHeight: 26,
    letterSpacing: -0.4,
  },
  metricLabel: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 11.5,
    fontWeight: 400,
    lineHeight: 15,
  },
  smallLabel: {
    fontFamily: FONT_FAMILIES.sans,
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 16,
  },
} as const satisfies Record<string, TypeStyle>;
