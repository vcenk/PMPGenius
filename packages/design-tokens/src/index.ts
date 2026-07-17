/**
 * PMPGenius design tokens — Mobile Design System v2.
 *
 * Single source of truth for color, type, spacing, radius, elevation, and
 * motion across the mobile app, public web, and admin. Direction: deep decision
 * blue + a signature warm amber on a navy-tinted system — confident and
 * professional, deliberately distinct from look-alike apps. Amber is reserved
 * for streaks, focus, and readiness; green/red are reserved for answer
 * correctness and status. Correctness and state must never be signalled by
 * color alone — pair these tokens with icons and text.
 *
 * Values mirror the approved design source in brand/design/PMPGenius-Mobile.dc.html.
 * Keep this file free of platform imports so every workspace can consume it.
 */

/** Raw color ramps. Prefer the semantic `lightTheme` / `darkTheme` aliases in
 * product code; reach for a raw ramp only when defining a new semantic role. */
export const colors = {
  brand: {
    900: '#172F6B',
    800: '#1E40AF',
    700: '#1D4ED8',
    600: '#2563EB',
    500: '#3B82F6',
    400: '#60A5FA',
    300: '#93C5FD',
    100: '#DBEAFE',
    50: '#EFF6FF',
  },
  amber: {
    700: '#B45309',
    600: '#D97706',
    500: '#F0B429',
    100: '#FEF3C7',
  },
  ink: {
    950: '#0B1220',
    900: '#111A2E',
    800: '#1E293B',
    700: '#334155',
    600: '#475569',
    500: '#64748B',
    400: '#94A3B8',
    300: '#CBD5E1',
    200: '#E2E8F0',
  },
  surface: {
    0: '#FFFFFF',
    50: '#F7F9FC',
    100: '#EEF2F7',
    app: '#F6F8FB',
  },
  dark: {
    base: '#0B1220',
    raised: '#131C2E',
  },
  success: { 700: '#15803D', 600: '#16A34A', 100: '#DCFCE7' },
  warning: { 700: '#B45309', 600: '#D97706', 100: '#FEF3C7' },
  danger: { 700: '#B91C1C', 600: '#DC2626', 100: '#FEE2E2', border: '#FECACA' },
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
  lg: 14,
  xl: 20,
  '2xl': 26,
  pill: 9999,
} as const;

/**
 * Font families. Schibsted Grotesk carries headings, numerals, and the
 * wordmark; JetBrains Mono handles eyebrows, labels, and data; body/UI stays on
 * the native system stack for speed and dynamic-type support. The mobile app
 * must load the two web fonts (expo-font); web/admin load them via Google Fonts.
 */
export const fontFamily = {
  display: 'Schibsted Grotesk',
  mono: 'JetBrains Mono',
  body: 'System',
} as const;

/**
 * Type ramp. Sizes are unitless points (React Native) that map 1:1 to CSS
 * pixels on web. `weight` is a string so it is valid for both React Native
 * `fontWeight` and CSS `font-weight`. `family` names the intended face.
 */
export const typography = {
  display: {
    family: fontFamily.display,
    fontSize: 32,
    lineHeight: 38,
    weight: '700',
    letterSpacing: -0.5,
  },
  h1: {
    family: fontFamily.display,
    fontSize: 28,
    lineHeight: 34,
    weight: '600',
    letterSpacing: -0.3,
  },
  h2: {
    family: fontFamily.display,
    fontSize: 22,
    lineHeight: 28,
    weight: '600',
    letterSpacing: -0.2,
  },
  h3: {
    family: fontFamily.display,
    fontSize: 18,
    lineHeight: 24,
    weight: '600',
    letterSpacing: 0,
  },
  numeral: {
    family: fontFamily.display,
    fontSize: 64,
    lineHeight: 64,
    weight: '800',
    letterSpacing: -2,
  },
  body: {
    family: fontFamily.body,
    fontSize: 16,
    lineHeight: 24,
    weight: '400',
    letterSpacing: 0,
  },
  small: {
    family: fontFamily.body,
    fontSize: 14,
    lineHeight: 20,
    weight: '400',
    letterSpacing: 0,
  },
  eyebrow: {
    family: fontFamily.mono,
    fontSize: 12,
    lineHeight: 16,
    weight: '600',
    letterSpacing: 1.5,
  },
} as const;

/**
 * Elevation tokens. The direction favors soft, brand-tinted depth over heavy
 * shadows. Each carries a CSS `boxShadow` plus the discrete React Native fields.
 * `brand` is the signature glow under primary/amber CTAs.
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
    boxShadow: '0 1px 2px rgba(11, 18, 32, 0.08)',
    shadowColor: '#0B1220',
    shadowOpacity: 0.08,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  md: {
    boxShadow: '0 8px 22px rgba(11, 18, 32, 0.08)',
    shadowColor: '#0B1220',
    shadowOpacity: 0.08,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  brand: {
    boxShadow: '0 6px 16px rgba(37, 99, 235, 0.28)',
    shadowColor: '#2563EB',
    shadowOpacity: 0.28,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
} as const;

/** Motion durations (ms) and easing curves. Respect reduced-motion at call sites. */
export const motion = {
  duration: { instant: 80, fast: 150, base: 240, slow: 360 },
  easing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    emphasized: 'cubic-bezier(0.2, 0, 0, 1.2)',
  },
} as const;

/** Focus ring, shared by every interactive element for keyboard/AT users. */
export const focusRing = {
  color: colors.brand[300],
  width: 2,
  offset: 2,
} as const;

/** Semantic roles for light mode. Consume these rather than raw ramps. */
export const lightTheme = {
  backgroundBase: colors.surface.app,
  backgroundRaised: colors.surface[0],
  backgroundSunken: colors.surface[100],
  border: colors.ink[200],
  borderStrong: colors.ink[300],
  textPrimary: colors.ink[950],
  textSecondary: colors.ink[600],
  textMuted: colors.ink[400],
  textOnBrand: colors.surface[0],
  brand: colors.brand[600],
  brandHover: colors.brand[700],
  brandPressed: colors.brand[900],
  brandSubtle: colors.brand[50],
  accent: colors.amber[500],
  accentText: colors.amber[700],
  accentSubtle: colors.amber[100],
  success: colors.success[600],
  warning: colors.warning[600],
  danger: colors.danger[600],
  focusRing: colors.brand[300],
} as const;

/** Semantic roles for dark mode (navy-tinted, not black). Keys mirror `lightTheme`. */
export const darkTheme = {
  backgroundBase: colors.dark.base,
  backgroundRaised: colors.dark.raised,
  backgroundSunken: colors.dark.base,
  border: colors.ink[800],
  borderStrong: colors.ink[700],
  textPrimary: colors.surface[0],
  textSecondary: colors.ink[400],
  textMuted: colors.ink[500],
  textOnBrand: colors.surface[0],
  brand: colors.brand[500],
  brandHover: colors.brand[400],
  brandPressed: colors.brand[700],
  brandSubtle: colors.brand[900],
  accent: colors.amber[500],
  accentText: colors.amber[500],
  accentSubtle: 'rgba(240, 180, 41, 0.15)',
  success: colors.success[600],
  warning: colors.warning[600],
  danger: colors.danger[600],
  focusRing: colors.brand[400],
} as const;

export type ThemeColors = { readonly [K in keyof typeof lightTheme]: string };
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
