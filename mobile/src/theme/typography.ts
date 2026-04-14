/**
 * ADHDer Design System — Typography
 * Clean, readable fonts optimized for ADHD focus
 */

import { Platform } from 'react-native';

const fontFamily = Platform.select({
  android: 'Roboto',
  default: 'System',
});

export const typography = {
  fonts: {
    regular: fontFamily,
    medium: fontFamily,
    bold: fontFamily,
  },

  sizes: {
    xs:    11,
    sm:    13,
    md:    15,
    lg:    17,
    xl:    20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },

  weights: {
    regular: '400' as const,
    medium:  '500' as const,
    semibold: '600' as const,
    bold:    '700' as const,
  },

  lineHeights: {
    tight:  1.2,
    normal: 1.5,
    relaxed: 1.75,
  },

  // Pre-composed text styles
  variants: {
    h1: {
      fontSize: 30,
      fontWeight: '700' as const,
      lineHeight: 36,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 24,
      fontWeight: '700' as const,
      lineHeight: 30,
      letterSpacing: -0.3,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 26,
    },
    body: {
      fontSize: 15,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    bodyMedium: {
      fontSize: 15,
      fontWeight: '500' as const,
      lineHeight: 22,
    },
    caption: {
      fontSize: 13,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
    label: {
      fontSize: 11,
      fontWeight: '600' as const,
      lineHeight: 14,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    button: {
      fontSize: 15,
      fontWeight: '600' as const,
      lineHeight: 20,
    },
  },
} as const;

export type TypographyVariant = keyof typeof typography.variants;
