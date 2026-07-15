export const colors = {
  ink: {
    950: '#0B1220',
    800: '#1E293B',
    600: '#475569',
  },
  surface: {
    0: '#FFFFFF',
    50: '#F7F9FC',
    100: '#EEF2F7',
  },
  brand: {
    700: '#1D4ED8',
    600: '#2563EB',
    100: '#DBEAFE',
  },
  accent: { 600: '#0891B2' },
  success: { 600: '#16A34A' },
  warning: { 600: '#D97706' },
  danger: { 600: '#DC2626' },
} as const;

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 24,
} as const;
