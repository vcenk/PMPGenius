import { elevation, radius } from '@pmpgenius/design-tokens';
import type { ReactNode } from 'react';
import { Pressable } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { PlusIcon } from '../icons';

interface Props {
  onPress?: () => void;
  icon?: ReactNode;
  accessibilityLabel: string;
}

/** Floating action button — one primary action per screen. */
export function FAB({ onPress, icon, accessibilityLabel }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: 58,
          height: 58,
          borderRadius: radius.xl,
          backgroundColor: colors.brand,
          alignItems: 'center',
          justifyContent: 'center',
        },
        elevation.brand,
        pressed && { transform: [{ scale: 0.94 }] },
      ]}
    >
      {icon ?? <PlusIcon color="#FFFFFF" size={26} />}
    </Pressable>
  );
}
