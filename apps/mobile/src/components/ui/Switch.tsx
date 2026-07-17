import { radius } from '@pmpgenius/design-tokens';
import { Pressable, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

interface Props {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel?: string;
}

/** Toggle switch. */
export function Switch({ value, onValueChange, accessibilityLabel }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => onValueChange(!value)}
      style={{
        width: 48,
        height: 28,
        borderRadius: radius.pill,
        backgroundColor: value ? colors.brand : colors.borderStrong,
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: 3,
          left: value ? 23 : 3,
          width: 22,
          height: 22,
          borderRadius: radius.pill,
          backgroundColor: '#FFFFFF',
          shadowColor: '#0B1220',
          shadowOpacity: 0.25,
          shadowRadius: 3,
          shadowOffset: { width: 0, height: 1 },
          elevation: 2,
        }}
      />
    </Pressable>
  );
}
