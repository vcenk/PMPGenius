import { radius, spacing } from '@pmpgenius/design-tokens';
import { Pressable, Text as RNText } from 'react-native';

import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

interface Props {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

/** Selectable filter chip (pill). Selected = solid brand; idle = outlined. */
export function Chip({ label, selected = false, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        paddingVertical: spacing[2] - 1,
        paddingHorizontal: spacing[3],
        borderRadius: radius.pill,
        backgroundColor: selected ? colors.brand : colors.backgroundRaised,
        borderWidth: selected ? 0 : 1,
        borderColor: colors.border,
      }}
    >
      <RNText
        style={{
          fontSize: 13,
          fontFamily: resolveFontFamily('JetBrains Mono', '500'),
          color: selected ? colors.textOnBrand : colors.textSecondary,
        }}
      >
        {label}
      </RNText>
    </Pressable>
  );
}
