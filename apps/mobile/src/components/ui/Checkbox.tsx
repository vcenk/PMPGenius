import { Pressable, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { CheckIcon } from '../icons';
import { Text } from './Text';

interface Props {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

/** Checkbox with optional label. */
export function Checkbox({ checked, onChange, label }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: checked ? colors.brand : 'transparent',
          borderWidth: checked ? 0 : 2,
          borderColor: colors.borderStrong,
        }}
      >
        {checked ? <CheckIcon color="#FFFFFF" size={13} /> : null}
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
