import { spacing } from '@pmpgenius/design-tokens';

import { Card, Screen, Text } from '../../components/ui';
import { useTheme } from '../../theme/ThemeProvider';

export default function PracticeScreen() {
  const { colors } = useTheme();
  return (
    <Screen scroll>
      <Text variant="eyebrow" color={colors.accentText}>
        PRACTICE
      </Text>
      <Text variant="h1" style={{ marginTop: 4, marginBottom: 6 }}>
        Question sets
      </Text>
      <Text color={colors.textSecondary} style={{ marginBottom: spacing[5] }}>
        Scenario questions with per-option rationale and Mistake DNA
      </Text>
      <Card>
        <Text variant="small" color={colors.textSecondary}>
          The question, answer-state, and explanation screens are designed and
          land in the next build pass.
        </Text>
      </Card>
    </Screen>
  );
}
