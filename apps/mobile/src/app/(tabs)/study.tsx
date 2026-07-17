import { spacing } from '@pmpgenius/design-tokens';

import { Card, Screen, Text } from '../../components/ui';
import { useTheme } from '../../theme/ThemeProvider';

export default function StudyScreen() {
  const { colors } = useTheme();
  return (
    <Screen scroll>
      <Text variant="eyebrow" color={colors.accentText}>
        STUDY
      </Text>
      <Text variant="h1" style={{ marginTop: 4, marginBottom: 6 }}>
        Learning paths
      </Text>
      <Text color={colors.textSecondary} style={{ marginBottom: spacing[5] }}>
        7 learning paths · July 2026 blueprint
      </Text>
      <Card>
        <Text variant="small" color={colors.textSecondary}>
          The learning-path list and lesson reader are designed and land in the
          next build pass.
        </Text>
      </Card>
    </Screen>
  );
}
