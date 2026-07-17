import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { BrandMark, CalendarIcon, ClockIcon } from '../components/icons';
import { Button, Card, Screen, Text } from '../components/ui';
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
      <View
        style={{
          flexDirection: 'row',
          gap: spacing[2],
          marginBottom: spacing[4],
        }}
      >
        {HOURS.map((h) => {
          const active = h === hours;
          return (
            <Pressable
              key={h}
              onPress={() => setHours(h)}
              style={{
                flex: 1,
                alignItems: 'center',
                paddingVertical: 11,
                borderRadius: radius.md,
                borderWidth: active ? 2 : 1,
                borderColor: active ? colors.brand : colors.border,
                backgroundColor: active
                  ? colors.brandSubtle
                  : colors.backgroundRaised,
              }}
            >
              <Text
                variant="small"
                color={active ? colors.brandHover : colors.textSecondary}
                style={{ fontWeight: active ? '600' : '400' }}
              >
                {h}
              </Text>
            </Pressable>
          );
        })}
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
