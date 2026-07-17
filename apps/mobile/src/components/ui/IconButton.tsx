import { radius } from '@pmpgenius/design-tokens';
import type { ReactNode } from 'react';
import { Pressable } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

interface Props {
  icon: ReactNode;
  onPress?: () => void;
  variant?: 'outline' | 'subtle';
  accessibilityLabel: string;
}

/** Square icon-only button. */
export function IconButton({
  icon,
  onPress,
  variant = 'outline',
  accessibilityLabel,
}: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={{
        width: 48,
        height: 48,
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:
          variant === 'subtle' ? colors.brandSubtle : colors.backgroundRaised,
        borderWidth: variant === 'outline' ? 1 : 0,
        borderColor: colors.borderStrong,
      }}
    >
      {icon}
    </Pressable>
  );
}
