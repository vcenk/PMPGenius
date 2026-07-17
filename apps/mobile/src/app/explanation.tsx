import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import {
  CheckIcon,
  CitationIcon,
  WarningTriangleIcon,
} from '../components/icons';
import { Button, Screen, Text } from '../components/ui';
import { useTheme } from '../theme/ThemeProvider';

export default function ExplanationScreen() {
  const { colors, mode } = useTheme();
  const router = useRouter();
  const dark = mode === 'dark';

  return (
    <Screen padded={false}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: spacing[5],
          paddingTop: spacing[3],
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing[2] + 1,
            marginBottom: spacing[4],
          }}
        >
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: radius.pill,
              backgroundColor: colors.success,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CheckIcon color="#FFFFFF" size={18} />
          </View>
          <View>
            <Text
              variant="h3"
              color={dark ? '#4ADE80' : '#15803D'}
              style={{ fontSize: 17 }}
            >
              Correct
            </Text>
            <Text
              variant="small"
              color={colors.textSecondary}
              style={{ fontSize: 12 }}
            >
              Answered in 38s · high confidence
            </Text>
          </View>
        </View>

        <RationaleCard
          tone="best"
          label="B · WHY IT'S BEST"
          text="Facilitating surfaces the real disagreement before you act — assess, then decide."
        />
        <RationaleCard
          tone="wrong"
          label="A · WHY IT'S WRONG"
          text="Escalating first skips your own responsibility to manage team conflict."
        />

        <View
          style={{
            backgroundColor: '#0B1220',
            borderRadius: radius.lg,
            padding: spacing[4],
            marginBottom: spacing[3],
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing[2],
              marginBottom: 6,
            }}
          >
            <WarningTriangleIcon color="#F0B429" size={16} />
            <Text variant="eyebrow" color="#F0B429">
              MISTAKE DNA
            </Text>
          </View>
          <Text
            variant="small"
            color="#CBD5E1"
            style={{ fontSize: 12.5, lineHeight: 18 }}
          >
            You avoided{' '}
            <Text color="#FFFFFF" style={{ fontWeight: '600' }}>
              premature escalation
            </Text>{' '}
            — down from 40% to 22% this month.
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing[2],
            backgroundColor: colors.backgroundRaised,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.md,
            paddingVertical: 10,
            paddingHorizontal: 12,
          }}
        >
          <CitationIcon color={colors.success} size={14} />
          <Text
            variant="small"
            color={colors.textSecondary}
            style={{ fontSize: 11.5 }}
          >
            PMBOK 7 · Team performance · verified Jul 2026
          </Text>
        </View>
      </View>

      <View
        style={{
          padding: spacing[4],
          paddingBottom: spacing[5],
          borderTopWidth: 1,
          borderTopColor: colors.backgroundSunken,
          backgroundColor: colors.backgroundRaised,
        }}
      >
        <Button
          label="Next question"
          variant="primary"
          size="lg"
          fullWidth
          onPress={() => router.back()}
        />
      </View>
    </Screen>
  );
}

function RationaleCard({
  tone,
  label,
  text,
}: {
  tone: 'best' | 'wrong';
  label: string;
  text: string;
}) {
  const { mode } = useTheme();
  const dark = mode === 'dark';
  const best = tone === 'best';
  const border = best
    ? dark
      ? '#166534'
      : '#16A34A'
    : dark
      ? '#7F1D1D'
      : '#FECACA';
  const bg = best
    ? dark
      ? 'rgba(22,163,74,0.14)'
      : '#DCFCE7'
    : dark
      ? 'rgba(220,38,38,0.12)'
      : '#FEF2F2';
  const labelColor = best
    ? dark
      ? '#4ADE80'
      : '#15803D'
    : dark
      ? '#F87171'
      : '#B91C1C';
  const textColor = best
    ? dark
      ? '#DCFCE7'
      : '#14532D'
    : dark
      ? '#FECACA'
      : '#7F1D1D';

  return (
    <View
      style={{
        backgroundColor: bg,
        borderWidth: best ? 2 : 1,
        borderColor: border,
        borderRadius: radius.md,
        padding: spacing[3] + 1,
        marginBottom: spacing[2] + 2,
      }}
    >
      <Text
        variant="small"
        color={labelColor}
        style={{ fontSize: 11, fontWeight: '600', marginBottom: 3 }}
      >
        {label}
      </Text>
      <Text
        variant="small"
        color={textColor}
        style={{ fontSize: 13, lineHeight: 19 }}
      >
        {text}
      </Text>
    </View>
  );
}
