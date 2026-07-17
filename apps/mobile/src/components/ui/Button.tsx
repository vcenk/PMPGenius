import { elevation } from '@pmpgenius/design-tokens';
import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text as RNText,
  View,
  type ViewStyle,
} from 'react-native';

import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

export type ButtonVariant =
  'primary' | 'secondary' | 'tertiary' | 'text' | 'amber' | 'danger';
export type ButtonSize = 'lg' | 'md' | 'sm';

interface Props {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const SIZES: Record<
  ButtonSize,
  {
    minHeight: number;
    padV: number;
    padH: number;
    radius: number;
    font: number;
  }
> = {
  lg: { minHeight: 52, padV: 15, padH: 20, radius: 14, font: 16 },
  md: { minHeight: 44, padV: 12, padH: 18, radius: 12, font: 14 },
  sm: { minHeight: 36, padV: 8, padH: 14, radius: 10, font: 13 },
};

/** Primary action button with the design's three-tier hierarchy, amber CTA,
 * destructive style, and full interaction states. */
export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  icon,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
}: Props) {
  const { colors } = useTheme();
  const dims = SIZES[size];
  const isDisabled = disabled || loading;

  const weight = variant === 'amber' ? '700' : '600';
  const fontFamily = resolveFontFamily('Schibsted Grotesk', weight);

  const palette: Record<
    ButtonVariant,
    { bg: string; fg: string; border?: string; shadow?: ViewStyle }
  > = {
    primary: {
      bg: colors.brand,
      fg: colors.textOnBrand,
      shadow: elevation.brand,
    },
    secondary: { bg: colors.brandSubtle, fg: colors.brandHover },
    tertiary: {
      bg: colors.backgroundRaised,
      fg: colors.textPrimary,
      border: colors.borderStrong,
    },
    text: { bg: 'transparent', fg: colors.brand },
    amber: {
      bg: colors.accent,
      fg: '#0B1220',
      shadow: {
        shadowColor: colors.accent,
        shadowOpacity: 0.3,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
        elevation: 6,
      },
    },
    danger: {
      bg: colors.backgroundRaised,
      fg: colors.danger,
      border: '#FECACA',
    },
  };
  const p = palette[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: dims.minHeight,
          paddingVertical: dims.padV,
          paddingHorizontal: dims.padH,
          borderRadius: dims.radius,
          borderWidth: p.border ? 1 : 0,
          borderColor: p.border,
          backgroundColor: isDisabled ? colors.backgroundSunken : p.bg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 9,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        !isDisabled && p.shadow,
        pressed && !isDisabled && { transform: [{ scale: 0.97 }] },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isDisabled ? colors.textMuted : p.fg} />
      ) : (
        <>
          {icon ? <View>{icon}</View> : null}
          <RNText
            style={{
              color: isDisabled ? colors.textMuted : p.fg,
              fontFamily,
              fontSize: dims.font,
            }}
          >
            {label}
          </RNText>
        </>
      )}
    </Pressable>
  );
}
