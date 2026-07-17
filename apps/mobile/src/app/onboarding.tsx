import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BrandMark, CalendarIcon, ClockIcon } from '../components/icons';
import { Button, Card, Screen, SegmentedControl, Text } from '../components/ui';
import { useTheme } from '../theme/ThemeProvider';

const HOURS = ['3–5', '6–8', '9+'];

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [hours, setHours] = useState('6–8');

  return (
    <Screen scroll>
      <BrandMark size={42} radius={14} />
      <Text
        variant="h1"
        style={{ marginTop: spacing[4], marginBottom: spacing[2] }}
      >
        Let&apos;s build your study plan
      </Text>
      <Text color={colors.textSecondary} style={{ marginBottom: spacing[5] }}>
        Three quick inputs and we&apos;ll shape a plan around the July 2026
        blueprint.
      </Text>

      <Text
        variant="eyebrow"
        color={colors.accentText}
        style={{ marginBottom: spacing[2] }}
      >
        EXAM DATE
      </Text>
      <Card style={{ marginBottom: spacing[4] }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            variant="small"
            color={colors.textPrimary}
            style={{ fontWeight: '600', fontSize: 15 }}
          >
            Aug 14, 2026
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing[2],
            }}
          >
            <Text
              variant="small"
              color={colors.brand}
              style={{ fontWeight: '600', fontSize: 12 }}
            >
              29 days
            </Text>
            <CalendarIcon color={colors.textSecondary} size={18} />
          </View>
        </View>
      </Card>

      <Text
        variant="eyebrow"
        color={colors.accentText}
        style={{ marginBottom: spacing[2] }}
      >
        HOURS PER WEEK
      </Text>
      <View style={{ marginBottom: spacing[4] }}>
        <SegmentedControl options={HOURS} value={hours} onChange={setHours} />
      </View>

      <Card style={{ marginBottom: spacing[6] }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing[3],
          }}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: radius.sm,
              backgroundColor: colors.accentSubtle,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ClockIcon color={colors.accentText} size={18} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              variant="small"
              color={colors.textPrimary}
              style={{ fontWeight: '600' }}
            >
              15-min diagnostic
            </Text>
            <Text
              variant="small"
              color={colors.textSecondary}
              style={{ fontSize: 12 }}
            >
              Calibrates your starting point
            </Text>
          </View>
        </View>
      </Card>

      <Button
        label="Build my plan"
        variant="primary"
        size="lg"
        fullWidth
        onPress={() => router.replace('/')}
      />
    </Screen>
  );
}
