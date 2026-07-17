import { typography } from '@pmpgenius/design-tokens';
import { Text as RNText, type TextProps, type TextStyle } from 'react-native';

import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

export type TextVariant = keyof typeof typography;

interface Props extends TextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
}

/** Typography primitive. Applies a design-system type token and resolves the
 * correct loaded font face for the current platform. */
export function Text({
  variant = 'body',
  color,
  align,
  weight,
  style,
  ...rest
}: Props) {
  const { colors } = useTheme();
  const token = typography[variant];
  const resolvedWeight = (weight ?? token.weight) as string;
  const fontFamily = resolveFontFamily(token.family, resolvedWeight);

  return (
    <RNText
      {...rest}
      style={[
        {
          color: color ?? colors.textPrimary,
          fontFamily,
          fontSize: token.fontSize,
          lineHeight: token.lineHeight,
          letterSpacing: token.letterSpacing,
          fontWeight: fontFamily
            ? undefined
            : (resolvedWeight as TextStyle['fontWeight']),
          textAlign: align,
        },
        style,
      ]}
    />
  );
}
