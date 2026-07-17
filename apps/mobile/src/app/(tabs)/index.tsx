import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { TargetIcon } from '../../components/icons';
import {
  Button,
  Card,
  GradientFill,
  ReadinessRing,
  Screen,
  Text,
} from '../../components/ui';
import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

export default function TodayScreen() {
  const { colors, mode, toggle } = useTheme();
  const router = useRouter();

  return (
    <Screen scroll>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: spacing[4],
        }}
      >
        <View>
          <Text variant="small" color={colors.textSecondary}>
            Good evening,
          </Text>
          <Text variant="h2">Sam</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing[2],
          }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
            onPress={toggle}
            style={{
              width: 34,
              height: 34,
              borderRadius: radius.pill,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.backgroundRaised,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Text style={{ fontSize: 15 }}>
              {mode === 'dark' ? '☀️' : '🌙'}
            </Text>
          </Pressable>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              backgroundColor: '#0B1220',
              paddingVertical: 7,
              paddingHorizontal: 11,
              borderRadius: radius.pill,
            }}
          >
            <Text style={{ fontSize: 12 }}>🔥</Text>
            <Text
              color="#F0B429"
              style={{
                fontFamily: resolveFontFamily('Schibsted Grotesk', '700'),
                fontSize: 12,
              }}
            >
              7
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Adjust study plan"
        onPress={() => router.push('/onboarding')}
        style={{
          borderRadius: radius.xl,
          overflow: 'hidden',
          padding: spacing[4] + 2,
          marginBottom: spacing[4],
        }}
      >
        <GradientFill id="todayCountdown" from="#1D4ED8" to="#172F6B" />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Text variant="eyebrow" color="#93C5FD">
              EXAM COUNTDOWN
            </Text>
            <Text
              color="#FFFFFF"
              style={{
                fontFamily: resolveFontFamily('Schibsted Grotesk', '800'),
                fontSize: 34,
                letterSpacing: -1,
                marginTop: 4,
              }}
            >
              29 days
            </Text>
          </View>
          <View style={{ alignItems: 'center', gap: 3 }}>
            <ReadinessRing percent={72} />
            <Text variant="small" color="#93C5FD">
              Readiness
            </Text>
          </View>
        </View>
      </Pressable>

      <Text
        variant="eyebrow"
        color={colors.accentText}
        style={{ marginBottom: spacing[2] }}
      >
        RECOMMENDED NOW
      </Text>
      <Card style={{ marginBottom: spacing[3] }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing[3],
            marginBottom: spacing[3],
          }}
        >
          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: radius.md,
              backgroundColor: colors.brand,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <TargetIcon color="#FFFFFF" size={22} />
          </View>
          <View style={{ flex: 1 }}>
            <Text variant="h3">Weak-area practice</Text>
            <Text variant="small" color={colors.textSecondary}>
              Stakeholder engagement · 10 Q
            </Text>
          </View>
        </View>
        <Button
          label="Start · 12 min"
          variant="amber"
          size="md"
          fullWidth
          onPress={() => router.push('/practice')}
        />
      </Card>

      <View style={{ flexDirection: 'row', gap: spacing[3] }}>
        <Card style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: resolveFontFamily('Schibsted Grotesk', '700'),
              fontSize: 22,
            }}
          >
            12
          </Text>
          <Text variant="small" color={colors.textSecondary}>
            Cards due
          </Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: resolveFontFamily('Schibsted Grotesk', '700'),
              fontSize: 22,
            }}
          >
            3
            <Text color={colors.textMuted} style={{ fontSize: 13 }}>
              /5
            </Text>
          </Text>
          <Text variant="small" color={colors.textSecondary}>
            Weekly goal
          </Text>
        </Card>
      </View>
    </Screen>
  );
}
