import { elevation, radius } from '@pmpgenius/design-tokens';
import { Pressable, Text as RNText, View } from 'react-native';

import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

interface Props {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

/** iOS-style segmented control: active segment lifts to a raised pill. */
export function SegmentedControl({ options, value, onChange }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.backgroundSunken,
        borderRadius: radius.md,
        padding: 4,
      }}
    >
      {options.map((opt) => {
        const active = opt === value;
        return (
          <Pressable
            key={opt}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(opt)}
            style={[
              {
                flex: 1,
                alignItems: 'center',
                paddingVertical: 9,
                borderRadius: radius.sm + 1,
                backgroundColor: active
                  ? colors.backgroundRaised
                  : 'transparent',
              },
              active && elevation.sm,
            ]}
          >
            <RNText
              style={{
                fontSize: 13,
                color: active ? colors.textPrimary : colors.textSecondary,
                fontFamily: active
                  ? resolveFontFamily('Schibsted Grotesk', '600')
                  : undefined,
              }}
            >
              {opt}
            </RNText>
          </Pressable>
        );
      })}
    </View>
  );
}
