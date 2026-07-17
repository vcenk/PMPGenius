import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text as RNText, View } from 'react-native';

import { BookmarkIcon, ClockIcon } from '../../components/icons';
import {
  AnswerOption,
  type AnswerState,
  Badge,
  Button,
  Screen,
  Text,
} from '../../components/ui';
import { useTheme } from '../../theme/ThemeProvider';

const OPTIONS = [
  { key: 'A', text: 'Escalate the conflict to the sponsor' },
  { key: 'B', text: 'Facilitate a discussion to understand both positions' },
  { key: 'C', text: 'Decide the approach yourself to save time' },
  { key: 'D', text: 'Assign the task to someone else entirely' },
];

const SEGMENTS = 6;
const ANSWERED = 4;

export default function PracticeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>('B');

  return (
    <Screen scroll>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: spacing[3],
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing[3],
          }}
        >
          <Text variant="small" color={colors.textSecondary}>
            Question 4 of 10
          </Text>
          <Pressable onPress={() => router.push('/scenario')}>
            <Text
              variant="small"
              color={colors.brand}
              style={{ fontWeight: '600' }}
            >
              Scenario Lab →
            </Text>
          </Pressable>
        </View>
        <Badge tone="warning" label="0:42" icon={<ClockIcon size={12} />} />
      </View>

      <View style={{ flexDirection: 'row', gap: 4, marginBottom: spacing[4] }}>
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 5,
              borderRadius: radius.pill,
              backgroundColor:
                i < ANSWERED ? colors.brand : colors.backgroundSunken,
            }}
          />
        ))}
      </View>

      <Text
        variant="eyebrow"
        color={colors.accentText}
        style={{ marginBottom: spacing[2] }}
      >
        SINGLE ANSWER · PEOPLE
      </Text>
      <RNText
        style={{
          fontSize: 15.5,
          lineHeight: 23,
          fontWeight: '500',
          color: colors.textPrimary,
          marginBottom: spacing[4],
        }}
      >
        Two senior team members disagree on the technical approach and it&apos;s
        blocking the sprint. What should you do{' '}
        <RNText style={{ fontWeight: '700' }}>first</RNText>?
      </RNText>

      <View style={{ gap: spacing[2] + 1, marginBottom: spacing[5] }}>
        {OPTIONS.map((o) => {
          const state: AnswerState = selected === o.key ? 'selected' : 'idle';
          return (
            <AnswerOption
              key={o.key}
              letter={o.key}
              text={o.text}
              state={state}
              onPress={() => setSelected(o.key)}
            />
          );
        })}
      </View>

      <View
        style={{
          flexDirection: 'row',
          gap: spacing[2] + 1,
          alignItems: 'center',
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Bookmark question"
          style={{
            width: 46,
            height: 46,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <BookmarkIcon color={colors.textSecondary} size={20} />
        </Pressable>
        <Button
          label="Submit answer"
          variant="primary"
          size="lg"
          fullWidth
          disabled={!selected}
          onPress={() => router.push('/explanation')}
          style={{ flex: 1 }}
        />
      </View>
    </Screen>
  );
}
