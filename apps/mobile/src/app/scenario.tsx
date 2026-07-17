import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { TableIcon } from '../components/icons';
import { Button, Card, Screen, Text } from '../components/ui';
import { resolveFontFamily } from '../theme/fonts';
import { useTheme } from '../theme/ThemeProvider';

const STATS = [
  { value: '3', label: 'Artifacts' },
  { value: '4', label: 'Questions' },
  { value: '2', label: 'Personas' },
];

export default function ScenarioScreen() {
  const { colors } = useTheme();
  const router = useRouter();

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
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: spacing[2],
          }}
        >
          <Text variant="eyebrow" color={colors.accentText}>
            SCENARIO LAB
          </Text>
          <Text
            variant="small"
            color={colors.textSecondary}
            style={{ fontSize: 11 }}
          >
            Step 2 of 4
          </Text>
        </View>
        <Text variant="h2" style={{ marginBottom: spacing[3] }}>
          The vendor delay
        </Text>

        <View
          style={{
            backgroundColor: colors.backgroundRaised,
            borderWidth: 1,
            borderColor: colors.border,
            borderLeftWidth: 3,
            borderLeftColor: colors.accent,
            borderRadius: radius.md,
            padding: spacing[3] + 1,
            marginBottom: spacing[3],
          }}
        >
          <Text
            variant="small"
            color={colors.accentText}
            style={{ fontSize: 11, fontWeight: '600', marginBottom: 4 }}
          >
            NEW INFORMATION
          </Text>
          <Text
            variant="small"
            color={colors.textSecondary}
            style={{ fontSize: 13, lineHeight: 19.5 }}
          >
            Your key vendor slips two weeks. The sponsor still expects the
            original launch date, and the team is already at capacity.
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            gap: spacing[2],
            marginBottom: spacing[4],
          }}
        >
          {STATS.map((s) => (
            <View
              key={s.label}
              style={{
                flex: 1,
                backgroundColor: colors.brandSubtle,
                borderRadius: radius.md,
                paddingVertical: 11,
                alignItems: 'center',
              }}
            >
              <Text
                color={colors.brandHover}
                style={{
                  fontFamily: resolveFontFamily('Schibsted Grotesk', '700'),
                  fontSize: 17,
                }}
              >
                {s.value}
              </Text>
              <Text
                variant="small"
                color={colors.textSecondary}
                style={{ fontSize: 10.5 }}
              >
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        <Text
          variant="eyebrow"
          color={colors.textMuted}
          style={{ marginBottom: spacing[2] }}
        >
          ATTACHED ARTIFACT
        </Text>
        <Card>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing[3],
            }}
          >
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: radius.sm,
                backgroundColor: '#0B1220',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TableIcon color={colors.accent} size={18} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                variant="small"
                color={colors.textPrimary}
                style={{ fontWeight: '600' }}
              >
                Risk register (v3)
              </Text>
              <Text
                variant="small"
                color={colors.textSecondary}
                style={{ fontSize: 11.5 }}
              >
                Tap to inspect · 6 rows
              </Text>
            </View>
          </View>
        </Card>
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
          label="Decide next action"
          variant="amber"
          size="lg"
          fullWidth
          onPress={() => router.push('/practice')}
        />
      </View>
    </Screen>
  );
}
