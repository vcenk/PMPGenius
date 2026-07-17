import { spacing } from '@pmpgenius/design-tokens';

import { Card, Screen, Text } from '../../components/ui';
import { useTheme } from '../../theme/ThemeProvider';

export default function CoachScreen() {
  const { colors } = useTheme();
  return (
    <Screen scroll>
      <Text variant="eyebrow" color={colors.accentText}>
        COACH
      </Text>
      <Text variant="h1" style={{ marginTop: 4, marginBottom: 6 }}>
        Ask the coach
      </Text>
      <Text color={colors.textSecondary} style={{ marginBottom: spacing[5] }}>
        A grounded coach that explains the reasoning, not just the answer
      </Text>
      <Card>
        <Text variant="small" color={colors.textSecondary}>
          The coach entry points and grounded chat are designed and land in the
          next build pass.
        </Text>
      </Card>
    </Screen>
  );
}
