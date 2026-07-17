import { radius } from '@pmpgenius/design-tokens';
import { View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

interface Props {
  /** 0–1 fraction complete. */
  value: number;
  color?: string;
  height?: number;
}

/** Rounded progress track. */
export function ProgressBar({ value, color, height = 7 }: Props) {
  const { colors } = useTheme();
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ now: Math.round(clamped * 100), min: 0, max: 100 }}
      style={{
        height,
        borderRadius: radius.pill,
        backgroundColor: colors.backgroundSunken,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${clamped * 100}%`,
          height: '100%',
          borderRadius: radius.pill,
          backgroundColor: color ?? colors.brand,
        }}
      />
    </View>
  );
}
