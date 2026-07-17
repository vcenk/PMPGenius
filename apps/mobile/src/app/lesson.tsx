import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { ChevronLeftIcon } from '../components/icons';
import { Button, ProgressBar, Screen, Text } from '../components/ui';
import { useTheme } from '../theme/ThemeProvider';

const KEY_TERMS = ['Impediment', 'Facilitation', 'Trust'];

export default function LessonScreen() {
  const { colors, mode } = useTheme();
  const router = useRouter();

  return (
    <Screen padded={false}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: spacing[5],
          paddingTop: spacing[2],
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: spacing[4],
          }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={() => router.back()}
            style={{
              width: 34,
              height: 34,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.backgroundRaised,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeftIcon color={colors.textPrimary} size={16} />
          </Pressable>
          <View
            style={{
              backgroundColor: colors.brandSubtle,
              paddingVertical: 6,
              paddingHorizontal: 11,
              borderRadius: radius.pill,
            }}
          >
            <Text
              variant="small"
              color={colors.brand}
              style={{ fontSize: 12, fontWeight: '600' }}
            >
              Lesson 2 of 5
            </Text>
          </View>
        </View>

        <Text
          variant="eyebrow"
          color={colors.brand}
          style={{ marginBottom: 4 }}
        >
          LESSON 2.3 · PEOPLE
        </Text>
        <Text variant="h2" style={{ marginBottom: spacing[3] }}>
          Servant leadership
        </Text>
        <ProgressBar value={0.45} height={6} />

        <View
          style={{
            backgroundColor:
              mode === 'dark' ? 'rgba(37,99,235,0.14)' : colors.brandSubtle,
            borderWidth: mode === 'dark' ? 1 : 0,
            borderColor: '#1E3A8A',
            borderRadius: radius.lg,
            padding: spacing[4],
            marginTop: spacing[4],
            marginBottom: spacing[4],
          }}
        >
          <Text
            variant="eyebrow"
            color={colors.brandHover}
            style={{ marginBottom: 5 }}
          >
            LEARNING OBJECTIVE
          </Text>
          <Text
            variant="small"
            color={colors.textPrimary}
            style={{ fontSize: 13.5, lineHeight: 20 }}
          >
            Recognize when to remove impediments versus direct the team.
          </Text>
        </View>

        <Text
          color={colors.textSecondary}
          style={{ fontSize: 14.5, lineHeight: 23, marginBottom: spacing[4] }}
        >
          A servant leader prioritizes the team&apos;s needs and clears
          obstacles so members can do their best work — influence and trust over
          positional authority.
        </Text>

        <Text
          variant="eyebrow"
          color={colors.textMuted}
          style={{ marginBottom: spacing[2] }}
        >
          KEY TERMS
        </Text>
        <View
          style={{ flexDirection: 'row', gap: spacing[2], flexWrap: 'wrap' }}
        >
          {KEY_TERMS.map((t) => (
            <View
              key={t}
              style={{
                paddingVertical: 5,
                paddingHorizontal: 11,
                borderRadius: radius.pill,
                backgroundColor: colors.backgroundRaised,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text
                variant="small"
                color={colors.textSecondary}
                style={{ fontSize: 12.5 }}
              >
                {t}
              </Text>
            </View>
          ))}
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
          label="Continue to knowledge check"
          variant="primary"
          size="lg"
          fullWidth
          onPress={() => router.push('/practice')}
        />
      </View>
    </Screen>
  );
}
