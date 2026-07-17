import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';

import { ArrowRightIcon } from '../../components/icons';
import {
  Badge,
  Card,
  GradientFill,
  ProgressBar,
  Screen,
  Text,
} from '../../components/ui';
import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

const DOMAINS = [
  { name: 'People', value: 0.78, color: '#16A34A', pct: '78%' },
  { name: 'Process', value: 0.71, color: '#2563EB', pct: '71%' },
  { name: 'Business env.', value: 0.58, color: '#D97706', pct: '58%' },
];

export default function ProgressScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <Screen scroll>
      <Text variant="h2" style={{ marginBottom: spacing[3] }}>
        Readiness
      </Text>

      <View
        style={{
          borderRadius: radius.xl,
          overflow: 'hidden',
          padding: spacing[4] + 2,
          marginBottom: spacing[3],
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing[4],
        }}
      >
        <GradientFill id="readinessCard" from="#1D4ED8" to="#172F6B" />
        <BigRing percent={72} />
        <View style={{ flex: 1, gap: spacing[2] }}>
          <Text variant="small" color="#93C5FD">
            On track for Aug 14
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(240,180,41,0.16)',
              paddingVertical: 5,
              paddingHorizontal: 9,
              borderRadius: radius.sm,
            }}
          >
            <Text color="#F0B429" style={{ fontSize: 12 }}>
              ▲ +6 this week
            </Text>
          </View>
        </View>
      </View>

      <Text
        variant="eyebrow"
        color={colors.textMuted}
        style={{ marginBottom: spacing[2] }}
      >
        BY DOMAIN
      </Text>
      <View style={{ gap: spacing[3], marginBottom: spacing[4] }}>
        {DOMAINS.map((d) => (
          <View key={d.name}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 4,
              }}
            >
              <Text variant="small" color={colors.textPrimary}>
                {d.name}
              </Text>
              <Text
                variant="small"
                color={d.color}
                style={{ fontWeight: '600' }}
              >
                {d.pct}
              </Text>
            </View>
            <ProgressBar value={d.value} color={d.color} />
          </View>
        ))}
      </View>

      <Card style={{ marginBottom: spacing[3] }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Text
              variant="small"
              color={colors.textPrimary}
              style={{ fontWeight: '600' }}
            >
              Confidence calibration
            </Text>
            <Text
              variant="small"
              color={colors.textSecondary}
              style={{ fontSize: 11.5 }}
            >
              Slightly overconfident
            </Text>
          </View>
          <Badge tone="warning" label="+8%" />
        </View>
      </Card>

      <Pressable onPress={() => router.push('/paywall')}>
        <Card raised style={{ borderColor: colors.accent, borderWidth: 1 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                variant="small"
                color={colors.accentText}
                style={{ fontWeight: '600' }}
              >
                Unlock full readiness
              </Text>
              <Text
                variant="small"
                color={colors.textSecondary}
                style={{ fontSize: 11.5 }}
              >
                Simulations, Scenario Lab, and the coach
              </Text>
            </View>
            <ArrowRightIcon color={colors.accentText} size={18} />
          </View>
        </Card>
      </Pressable>
    </Screen>
  );
}

function BigRing({ percent }: { percent: number }) {
  const size = 86;
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - percent / 100);
  return (
    <Svg width={size} height={size} viewBox="0 0 86 86">
      <Circle
        cx={43}
        cy={43}
        r={r}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth={9}
        fill="none"
      />
      <Circle
        cx={43}
        cy={43}
        r={r}
        stroke="#F0B429"
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform="rotate(-90 43 43)"
      />
      <SvgText
        x={43}
        y={40}
        textAnchor="middle"
        fontFamily={resolveFontFamily('Schibsted Grotesk', '800')}
        fontSize={26}
        fill="#FFFFFF"
      >
        {String(percent)}
      </SvgText>
      <SvgText
        x={43}
        y={55}
        textAnchor="middle"
        fontFamily={resolveFontFamily('JetBrains Mono', '500')}
        fontSize={10}
        fill="#93C5FD"
      >
        READY
      </SvgText>
    </Svg>
  );
}
