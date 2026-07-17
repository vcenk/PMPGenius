import { spacing } from '@pmpgenius/design-tokens';

import { Card, Screen, Text } from '../../components/ui';
import { useTheme } from '../../theme/ThemeProvider';

export default function ProgressScreen() {
  const { colors } = useTheme();
  return (
    <Screen scroll>
      <Text variant="eyebrow" color={colors.accentText}>
        PROGRESS
      </Text>
      <Text variant="h1" style={{ marginTop: 4, marginBottom: 6 }}>
        Readiness
      </Text>
      <Text color={colors.textSecondary} style={{ marginBottom: spacing[5] }}>
        Explainable readiness with domain trends
      </Text>
      <Card>
        <Text variant="small" color={colors.textSecondary}>
          The readiness breakdown and domain trends are designed and land in the
          next build pass.
        </Text>
      </Card>
    </Screen>
  );
}
