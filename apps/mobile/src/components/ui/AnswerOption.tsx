import { radius } from '@pmpgenius/design-tokens';
import { Pressable, Text as RNText, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { CheckIcon, XIcon } from '../icons';

export type AnswerState = 'idle' | 'selected' | 'correct' | 'incorrect';

interface Props {
  letter: string;
  text: string;
  state?: AnswerState;
  onPress?: () => void;
}

/** Practice answer option. Encodes state with border + fill + icon + label —
 * never color alone (WCAG). */
export function AnswerOption({ letter, text, state = 'idle', onPress }: Props) {
  const { colors, mode } = useTheme();
  const dark = mode === 'dark';

  const cfg = {
    idle: {
      border: colors.border,
      borderWidth: 1,
      bg: colors.backgroundRaised,
      circleBg: 'transparent',
      circleBorder: colors.borderStrong,
      letter: colors.textSecondary,
      text: colors.textPrimary,
      weight: '400' as const,
    },
    selected: {
      border: colors.brand,
      borderWidth: 2,
      bg: colors.brandSubtle,
      circleBg: colors.brand,
      circleBorder: colors.brand,
      letter: '#FFFFFF',
      text: colors.textPrimary,
      weight: '500' as const,
    },
    correct: {
      border: colors.success,
      borderWidth: 2,
      bg: dark ? 'rgba(22,163,74,0.16)' : '#DCFCE7',
      circleBg: colors.success,
      circleBorder: colors.success,
      letter: '#FFFFFF',
      text: dark ? '#BBF7D0' : '#14532D',
      weight: '600' as const,
    },
    incorrect: {
      border: colors.danger,
      borderWidth: 2,
      bg: dark ? 'rgba(220,38,38,0.16)' : '#FEE2E2',
      circleBg: colors.danger,
      circleBorder: colors.danger,
      letter: '#FFFFFF',
      text: dark ? '#FECACA' : '#7F1D1D',
      weight: '600' as const,
    },
  }[state];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: state !== 'idle' }}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
        padding: 13,
        borderRadius: radius.md,
        borderWidth: cfg.borderWidth,
        borderColor: cfg.border,
        backgroundColor: cfg.bg,
      }}
    >
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: radius.pill,
          borderWidth: state === 'idle' ? 1.5 : 0,
          borderColor: cfg.circleBorder,
          backgroundColor: cfg.circleBg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {state === 'correct' ? (
          <CheckIcon color="#FFFFFF" size={14} />
        ) : state === 'incorrect' ? (
          <XIcon color="#FFFFFF" size={13} />
        ) : (
          <RNText
            style={{ fontSize: 11, fontWeight: '600', color: cfg.letter }}
          >
            {letter}
          </RNText>
        )}
      </View>
      <RNText
        style={{
          flex: 1,
          fontSize: 13.5,
          lineHeight: 19,
          color: cfg.text,
          fontWeight: cfg.weight,
        }}
      >
        {text}
      </RNText>
    </Pressable>
  );
}
