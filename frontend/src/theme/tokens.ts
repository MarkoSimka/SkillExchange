/**
 * Design tokens — single source of truth for the SkillExchange visual language.
 *
 * These are consumed in two places:
 *   1. `tailwind.config.ts`, which spreads them into `theme.extend` so every
 *      token below becomes a Tailwind utility (e.g. `bg-primary`, `text-headline-lg`).
 *   2. Anywhere in application code that needs a raw value instead of a class
 *      name (charts, inline SVGs, third-party components, etc).
 *
 * Keeping tokens here — rather than duplicated across `tailwind.config` and
 * components — means a rebrand or dark-mode palette swap happens in one file.
 */

export const colors = {
  'surface-bright': '#f8f9ff',
  'surface-container-highest': '#d3e4fe',
  'surface-container': '#e5eeff',
  tertiary: '#571ac0',
  'surface-container-lowest': '#ffffff',
  'primary-fixed': '#e2dfff',
  'on-secondary-container': '#00714d',
  'primary-container': '#4f46e5',
  'on-tertiary-fixed-variant': '#5516be',
  'inverse-primary': '#c3c0ff',
  'on-tertiary-fixed': '#23005c',
  'on-primary-container': '#dad7ff',
  'inverse-on-surface': '#eaf1ff',
  'on-secondary': '#ffffff',
  'primary-fixed-dim': '#c3c0ff',
  'surface-container-high': '#dce9ff',
  'surface-variant': '#d3e4fe',
  'surface-container-low': '#eff4ff',
  'tertiary-container': '#6f3dd9',
  'on-primary-fixed': '#0f0069',
  'secondary-container': '#6cf8bb',
  surface: '#f8f9ff',
  background: '#f8f9ff',
  'outline-variant': '#c7c4d8',
  'on-primary': '#ffffff',
  primary: '#3525cd',
  secondary: '#006c49',
  'on-tertiary-container': '#e3d5ff',
  'on-primary-fixed-variant': '#3323cc',
  'on-error-container': '#93000a',
  'surface-dim': '#cbdbf5',
  'on-background': '#0b1c30',
  'on-tertiary': '#ffffff',
  'secondary-fixed-dim': '#4edea3',
  'on-error': '#ffffff',
  'surface-tint': '#4d44e3',
  'error-container': '#ffdad6',
  'on-secondary-fixed': '#002113',
  'tertiary-fixed-dim': '#d0bcff',
  'inverse-surface': '#213145',
  'on-secondary-fixed-variant': '#005236',
  error: '#ba1a1a',
  'on-surface': '#0b1c30',
  'on-surface-variant': '#464555',
  'tertiary-fixed': '#e9ddff',
  'secondary-fixed': '#6ffbbe',
  outline: '#777587',
} as const;

export const borderRadius = {
  DEFAULT: '0.25rem',
  lg: '0.5rem',
  xl: '0.75rem',
  full: '9999px',
} as const;

export const spacing = {
  'margin-mobile': '16px',
  'margin-desktop': '48px',
  'container-max': '1280px',
  unit: '4px',
  gutter: '24px',
} as const;

export const fontFamily = {
  'body-sm': ['Inter'],
  'headline-lg': ['Geist'],
  'body-md': ['Inter'],
  'headline-lg-mobile': ['Geist'],
  'label-sm': ['Geist'],
  'body-lg': ['Inter'],
  'display-lg': ['Geist'],
  'headline-md': ['Geist'],
  'label-md': ['Geist'],
  'headline-sm': ['Geist'],
} as const;

export const fontSize = {
  'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
  'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
  'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
  'headline-lg-mobile': ['28px', { lineHeight: '36px', fontWeight: '600' }],
  'label-sm': ['12px', { lineHeight: '14px', fontWeight: '500' }],
  'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
  'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' }],
  'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
  'label-md': ['14px', { lineHeight: '16px', letterSpacing: '0.05em', fontWeight: '600' }],
  'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '600' }],
} as const;

export const theme = {
  colors,
  borderRadius,
  spacing,
  fontFamily,
  fontSize,
} as const;

export type ThemeColorToken = keyof typeof colors;
