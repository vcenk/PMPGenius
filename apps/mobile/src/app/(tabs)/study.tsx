import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { CheckIcon, LockIcon } from '../../components/icons';
import { Card, Chip, ProgressBar, Screen, Text } from '../../components/ui';
import { resolveFontFamily } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';

const DOMAINS = ['People', 'Process', 'Business'];

interface PathItem {
  title: string;
  meta: string;
  status: 'done' | 'current' | 'locked';
  index?: number;
}

const PATHS: PathItem[] = [
  {
    title: 'Building a high-performing team',
    meta: '4 lessons · done',
    status: 'done',
  },
  {
    title: 'Servant leadership in action',
    meta: 'Continue · 2 of 5',
    status: 'current',
    index: 3,
  },
  {
    title: 'Managing conflict',
    meta: 'Locked · finish previous',
    status: 'locked',
  },
];

export default function StudyScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [active, setActive] = useState('People');

  return (
    <Screen scroll>
      <Text variant="h2">Study</Text>
      <Text
        variant="small"
        color={colors.textSecondary}
        style={{ marginBottom: spacing[4] }}
      >
        7 learning paths · July 2026 blueprint
      </Text>

      <View
        style={{
          flexDirection: 'row',
          gap: spacing[2],
          marginBottom: spacing[4],
        }}
      >
        {DOMAINS.map((d) => (
          <Chip
            key={d}
            label={d}
            selected={active === d}
            onPress={() => setActive(d)}
          />
        ))}
      </View>

      <Card style={{ marginBottom: spacing[3] }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: spacing[3],
          }}
        >
          <Text variant="h3">People domain</Text>
          <Text
            color={colors.success}
            style={{
              fontFamily: resolveFontFamily('Schibsted Grotesk', '600'),
              fontSize: 13,
            }}
          >
            64%
          </Text>
        </View>
        <ProgressBar value={0.64} color={colors.success} />
      </Card>

      <View style={{ gap: spacing[2] + 1 }}>
        {PATHS.map((p) => (
          <Pressable
            key={p.title}
            disabled={p.status === 'locked'}
            onPress={() => router.push('/lesson')}
          >
            <Card
              style={{
                opacity: p.status === 'locked' ? 0.65 : 1,
                borderColor:
                  p.status === 'current' ? colors.brand : colors.border,
                borderWidth: p.status === 'current' ? 2 : 1,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: spacing[3],
                }}
              >
                <PathBadge item={p} />
                <View style={{ flex: 1 }}>
                  <Text
                    variant="small"
                    color={colors.textPrimary}
                    style={{ fontWeight: '600' }}
                  >
                    {p.title}
                  </Text>
                  <Text
                    variant="small"
                    color={
                      p.status === 'current' ? colors.brand : colors.textMuted
                    }
                    style={{
                      fontSize: 11.5,
                      fontWeight: p.status === 'current' ? '600' : '400',
                    }}
                  >
                    {p.meta}
                  </Text>
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

function PathBadge({ item }: { item: PathItem }) {
  const { colors } = useTheme();
  const base = {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  };
  if (item.status === 'done') {
    return (
      <View style={[base, { backgroundColor: '#DCFCE7' }]}>
        <CheckIcon color={colors.success} size={15} />
      </View>
    );
  }
  if (item.status === 'current') {
    return (
      <View style={[base, { backgroundColor: colors.brand }]}>
        <Text
          color="#FFFFFF"
          style={{
            fontFamily: resolveFontFamily('Schibsted Grotesk', '700'),
            fontSize: 12,
          }}
        >
          {item.index}
        </Text>
      </View>
    );
  }
  return (
    <View style={[base, { backgroundColor: colors.backgroundSunken }]}>
      <LockIcon color={colors.textMuted} size={14} />
    </View>
  );
}
