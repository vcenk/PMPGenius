import { radius } from '@pmpgenius/design-tokens';
import type { ReactNode } from 'react';
import { Text as RNText, View } from 'react-native';

export type BadgeTone = 'brand' | 'success' | 'warning' | 'danger' | 'dark';

interface Props {
  label: string;
  tone?: BadgeTone;
  icon?: ReactNode;
}

const TONES: Record<BadgeTone, { bg: string; fg: string }> = {
  brand: { bg: '#EFF6FF', fg: '#1D4ED8' },
  success: { bg: '#DCFCE7', fg: '#15803D' },
  warning: { bg: '#FEF3C7', fg: '#B45309' },
  danger: { bg: '#FEE2E2', fg: '#B91C1C' },
  dark: { bg: '#0B1220', fg: '#F0B429' },
};

/** Compact status badge. Always pairs a tone with a label (never color alone). */
export function Badge({ label, tone = 'brand', icon }: Props) {
  const t = TONES[tone];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingVertical: 5,
        paddingHorizontal: 11,
        borderRadius: radius.sm,
        backgroundColor: t.bg,
      }}
    >
      {icon}
      <RNText style={{ fontSize: 12, fontWeight: '600', color: t.fg }}>
        {label}
      </RNText>
    </View>
  );
}
