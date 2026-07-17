import { elevation, radius, spacing } from '@pmpgenius/design-tokens';
import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

interface Props {
  children: ReactNode;
  padded?: boolean;
  raised?: boolean;
  style?: ViewStyle;
}

/** Surface card: raised white/navy panel with a hairline border. */
export function Card({
  children,
  padded = true,
  raised = false,
  style,
}: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: colors.backgroundRaised,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: radius.xl,
          padding: padded ? spacing[4] : 0,
        },
        raised && elevation.md,
        style,
      ]}
    >
      {children}
    </View>
  );
}
