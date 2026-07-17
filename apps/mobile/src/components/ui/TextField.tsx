import { radius } from '@pmpgenius/design-tokens';
import { useState } from 'react';
import { type KeyboardTypeOptions, TextInput, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { AlertCircleIcon } from '../icons';
import { Text } from './Text';

interface Props {
  label?: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

/** Text field with default / focused / error states. */
export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  helperText,
  error,
  keyboardType,
  autoCapitalize,
}: Props) {
  const { colors, mode } = useTheme();
  const [focused, setFocused] = useState(false);

  const border = error ? colors.danger : focused ? colors.brand : colors.border;
  const labelColor = error
    ? colors.danger
    : focused
      ? colors.brandHover
      : colors.textSecondary;

  return (
    <View>
      {label ? (
        <Text
          variant="small"
          color={labelColor}
          style={{ fontSize: 12, fontWeight: '600', marginBottom: 6 }}
        >
          {label}
        </Text>
      ) : null}
      <View
        style={{
          borderWidth: error || focused ? 2 : 1,
          borderColor: border,
          borderRadius: radius.md,
          backgroundColor: error
            ? mode === 'dark'
              ? 'rgba(220,38,38,0.10)'
              : '#FEF2F2'
            : colors.backgroundRaised,
          paddingHorizontal: 14,
          paddingVertical: error || focused ? 12 : 13,
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ fontSize: 15, color: colors.textPrimary, padding: 0 }}
        />
      </View>
      {error ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
            marginTop: 6,
          }}
        >
          <AlertCircleIcon color={colors.danger} size={13} />
          <Text variant="small" color={colors.danger} style={{ fontSize: 12 }}>
            {error}
          </Text>
        </View>
      ) : helperText ? (
        <Text
          variant="small"
          color={colors.textMuted}
          style={{ fontSize: 12, marginTop: 6 }}
        >
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}
