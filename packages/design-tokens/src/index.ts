/**
 * PMPGenius design tokens.
 *
 * Single source of truth for color, type, spacing, radius, elevation, and
 * motion across the mobile app, public web, and admin. Values follow the
 * documented design direction: professional, calm, analytical, and easy to
 * rebrand. Correctness and state must never be signalled by color alone —
 * pair these tokens with icons and text.
 *
 * Keep this file free of platform imports so every workspace can consume it.
 */

/** Raw color ramps. Prefer the semantic `lightTheme` / `darkTheme` aliases in
 * product code; reach for a raw ramp only when defining a new semantic role. */
export const colors = {
  ink: {
    950: '#0B1220',
    900: '#111A2E',
    800: '#1E293B',
    700: '#334155',
    600: '#475569',
    500: '#64748B',
    400: '#94A3B8',
  },
  surface: {
    0: '#FFFFFF',
    50: '#F7F9FC',
    100: '#EEF2F7',
    200: '#E2E8F0',
    300: '#CBD5E1',
  },
  brand: {
    900: '#172F6B',
    800: '#1E40AF',
    700: '#1D4ED8',
    600: '#2563EB',
    500: '#3B82F6',
    100: '#DBEAFE',
    50: '#EFF6FF',
  },
  accent: {
    700: '#0E7490',
    600: '#0891B2',
    500: '#06B6D4',
    100: '#CFF9FE',
  },
  success: { 700: '#15803D', 600: '#16A34A', 100: '#DCFCE7' },
  warning: { 700: '#B45309', 600: '#D97706', 100: '#FEF3C7' },
  danger: { 700: '#B91C1C', 600: '#DC2626', 100: '#FEE2E2' },
} as const;

/** 4-point spacing scale. */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

/** Corner radii. `pill` is fully rounded for chips and status dots. */
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  /** @deprecated Misnamed historical alias for `xl` (24). Use `xl` or `pill`. */
  full: 24,
  pill: 9999,
} as const;

/**
 * Type ramp. Sizes are unitless points (React Native) that map 1:1 to CSS
 * pixels on web. `weight` is a string so it is valid for both React Native
 * `fontWeight` and CSS `font-weight`.
 */
export const typography = {
  display: { fontSize: 32, lineHeight: 38, weight: '600', letterSpacing: -0.4 },
  h1: { fontSize: 28, lineHeight: 34, weight: '600', letterSpacing: -0.3 },
  h2: { fontSize: 22, lineHeight: 28, weight: '600', letterSpacing: -0.2 },
  h3: { fontSize: 18, lineHeight: 24, weight: '600', letterSpacing: 0 },
  body: { fontSize: 16, lineHeight: 24, weight: '400', letterSpacing: 0 },
  small: { fontSize: 14, lineHeight: 20, weight: '400', letterSpacing: 0 },
  caption: { fontSize: 12, lineHeight: 16, weight: '500', letterSpacing: 0 },
  eyebrow: { fontSize: 12, lineHeight: 16, weight: '600', letterSpacing: 1.2 },
} as const;

/**
 * Elevation tokens. The design direction prefers borders and surface contrast
 * over heavy shadows, so these stay intentionally soft. Each token carries both
 * a CSS `boxShadow` string and the discrete React Native shadow fields.
 */
export const elevation = {
  none: {
    boxShadow: 'none',
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  sm: {
    boxShadow: '0 1px 2px rgba(11, 18, 32, 0.06)',
    shadowColor: '#0B1220',
    shadowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  md: {
    boxShadow: '0 6px 16px rgba(11, 18, 32, 0.08)',
    shadowColor: '#0B1220',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  lg: {
    boxShadow: '0 16px 40px rgba(11, 18, 32, 0.12)',
    shadowColor: '#0B1220',
    shadowOpacity: 0.12,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
  },
} as const;

/** Motion durations (ms) and easing curves. Respect reduced-motion at call sites. */
export const motion = {
  duration: { instant: 80, fast: 160, base: 240, slow: 360 },
  easing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    emphasized: 'cubic-bezier(0.2, 0, 0, 1.2)',
  },
} as const;

/** Focus ring, shared by every interactive element for keyboard/AT users. */
export const focusRing = {
  color: colors.brand[500],
  width: 2,
  offset: 2,
} as const;

/**
 * Semantic roles for light mode. Product code should consume these rather than
 * raw ramps so a rebrand or theme swap stays centralized.
 */
export const lightTheme = {
  backgroundBase: colors.surface[50],
  backgroundRaised: colors.surface[0],
  backgroundSunken: colors.surface[100],
  border: colors.surface[100],
  borderStrong: colors.surface[200],
  textPrimary: colors.ink[950],
  textSecondary: colors.ink[600],
  textMuted: colors.ink[400],
  textOnBrand: colors.surface[0],
  brand: colors.brand[600],
  brandHover: colors.brand[700],
  brandSubtle: colors.brand[50],
  accent: colors.accent[600],
  success: colors.success[600],
  warning: colors.warning[600],
  danger: colors.danger[600],
  focusRing: focusRing.color,
} as const;

/** Semantic roles for dark mode. Keys mirror `lightTheme`. */
export const darkTheme = {
  backgroundBase: colors.ink[950],
  backgroundRaised: colors.ink[900],
  backgroundSunken: '#0A0F1C',
  border: colors.ink[800],
  borderStrong: colors.ink[700],
  textPrimary: colors.surface[0],
  textSecondary: colors.ink[400],
  textMuted: colors.ink[500],
  textOnBrand: colors.surface[0],
  brand: colors.brand[500],
  brandHover: colors.brand[600],
  brandSubtle: colors.brand[900],
  accent: colors.accent[500],
  success: colors.success[600],
  warning: colors.warning[600],
  danger: colors.danger[600],
  focusRing: colors.brand[500],
} as const;

export type ThemeColors = typeof lightTheme;
export type TypographyToken = (typeof typography)[keyof typeof typography];

/** Flatten a semantic theme into CSS custom properties for the web/admin apps. */
export function themeToCssVariables(
  theme: ThemeColors,
): Record<`--color-${string}`, string> {
  const toKebab = (value: string): string =>
    value.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);

  return Object.fromEntries(
    Object.entries(theme).map(([key, value]) => [
      `--color-${toKebab(key)}`,
      value,
    ]),
  ) as Record<`--color-${string}`, string>;
}
