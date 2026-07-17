import { radius, spacing } from '@pmpgenius/design-tokens';
import { Pressable, Text as RNText, View } from 'react-native';

import { ArrowRightIcon, CitationIcon } from '../../components/icons';
import { Screen, Text } from '../../components/ui';
import { useTheme } from '../../theme/ThemeProvider';

const SUGGESTED = ['Compare with mediating', 'Build a review set'];

export default function CoachScreen() {
  const { colors } = useTheme();

  return (
    <Screen padded={false}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: spacing[5],
          paddingTop: spacing[3],
        }}
      >
        <Text variant="h2">Coach</Text>
        <Text
          variant="small"
          color={colors.textSecondary}
          style={{ marginBottom: spacing[4] }}
        >
          Grounded in verified content only
        </Text>

        <View style={{ flex: 1, gap: spacing[3] }}>
          <View
            style={{
              alignSelf: 'flex-end',
              maxWidth: '82%',
              backgroundColor: colors.brand,
              borderRadius: 14,
              borderBottomRightRadius: 4,
              paddingVertical: 11,
              paddingHorizontal: 13,
            }}
          >
            <RNText
              style={{ color: '#FFFFFF', fontSize: 13.5, lineHeight: 19 }}
            >
              Why was B better than escalating?
            </RNText>
          </View>

          <View
            style={{
              alignSelf: 'flex-start',
              maxWidth: '88%',
              backgroundColor: colors.backgroundRaised,
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: 14,
              borderBottomLeftRadius: 4,
              padding: 13,
            }}
          >
            <RNText
              style={{
                color: colors.textPrimary,
                fontSize: 13.5,
                lineHeight: 20,
              }}
            >
              A PM should attempt to resolve team conflict directly before
              escalating. Escalation is appropriate only after facilitation
              fails or the issue exceeds your authority.
            </RNText>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                marginTop: 8,
              }}
            >
              <CitationIcon color={colors.brand} size={12} />
              <Text
                variant="small"
                color={colors.brand}
                style={{ fontSize: 11, fontWeight: '600' }}
              >
                PMBOK 7 · Team performance
              </Text>
            </View>
          </View>
        </View>

        <Text
          variant="eyebrow"
          color={colors.textMuted}
          style={{ marginTop: spacing[3], marginBottom: spacing[2] }}
        >
          SUGGESTED
        </Text>
        <View
          style={{ flexDirection: 'row', gap: spacing[2], flexWrap: 'wrap' }}
        >
          {SUGGESTED.map((s) => (
            <View
              key={s}
              style={{
                paddingVertical: 7,
                paddingHorizontal: 11,
                borderRadius: radius.pill,
                backgroundColor: colors.backgroundRaised,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text
                variant="small"
                color={colors.textPrimary}
                style={{ fontSize: 12 }}
              >
                {s}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing[2] + 1,
          paddingHorizontal: spacing[4],
          paddingTop: spacing[2] + 2,
          paddingBottom: spacing[4],
          borderTopWidth: 1,
          borderTopColor: colors.backgroundSunken,
          backgroundColor: colors.backgroundRaised,
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: colors.backgroundSunken,
            borderRadius: radius.pill,
            paddingVertical: 12,
            paddingHorizontal: 15,
          }}
        >
          <Text variant="small" color={colors.textMuted}>
            Ask about this question…
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Send"
          style={{
            width: 42,
            height: 42,
            borderRadius: radius.pill,
            backgroundColor: colors.brand,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowRightIcon color="#FFFFFF" size={19} />
        </Pressable>
      </View>
    </Screen>
  );
}
