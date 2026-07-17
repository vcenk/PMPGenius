import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { resolveFontFamily } from '../../theme/fonts';
import { Text } from './Text';

interface Props {
  /** 0–100. */
  percent: number;
  size?: number;
  stroke?: number;
  trackColor?: string;
  progressColor?: string;
  labelColor?: string;
}

/** Circular readiness gauge with a centered percent label. */
export function ReadinessRing({
  percent,
  size = 58,
  stroke = 6,
  trackColor = 'rgba(255,255,255,0.18)',
  progressColor = '#F0B429',
  labelColor = '#FFFFFF',
}: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = c * (1 - clamped / 100);
  const center = size / 2;

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle
          cx={center}
          cy={center}
          r={r}
          stroke={trackColor}
          strokeWidth={stroke}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={r}
          stroke={progressColor}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      <Text
        color={labelColor}
        style={{
          fontFamily: resolveFontFamily('Schibsted Grotesk', '700'),
          fontSize: size * 0.26,
        }}
      >
        {Math.round(clamped)}%
      </Text>
    </View>
  );
}
