import { radius } from '@pmpgenius/design-tokens';
import { Pressable, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { Text } from './Text';

interface Props {
  selected: boolean;
  onSelect: () => void;
  label?: string;
}

/** Radio control with optional label. */
export function Radio({ selected, onSelect, label }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onSelect}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: radius.pill,
          borderWidth: 2,
          borderColor: selected ? colors.brand : colors.borderStrong,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {selected ? (
          <View
            style={{
              width: 11,
              height: 11,
              borderRadius: radius.pill,
              backgroundColor: colors.brand,
            }}
          />
        ) : null}
      </View>
      {label ? (
        <Text
          variant="small"
          color={colors.textPrimary}
          style={{ fontSize: 13 }}
        >
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}
