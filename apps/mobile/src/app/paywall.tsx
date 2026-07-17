import { radius, spacing } from '@pmpgenius/design-tokens';
import { useRouter } from 'expo-router';
import { Pressable, Text as RNText, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark, CheckIcon } from '../components/icons';
import { resolveFontFamily } from '../theme/fonts';

const FEATURES = [
  'Unlimited timed mock exams',
  'Full Scenario & Artifact Labs',
  'Mistake DNA diagnostics',
];

const display700 = resolveFontFamily('Schibsted Grotesk', '700');

export default function PaywallScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B1220' }}>
      <View style={{ flex: 1, padding: spacing[5] }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={() => router.back()}
          style={{ alignSelf: 'flex-end' }}
        >
          <RNText style={{ color: '#64748B', fontSize: 20 }}>✕</RNText>
        </Pressable>

        <BrandMark size={46} radius={14} />
        <RNText
          style={{
            color: '#FFFFFF',
            fontFamily: display700,
            fontSize: 25,
            letterSpacing: -0.4,
            lineHeight: 30,
            marginTop: spacing[4],
            marginBottom: spacing[2],
          }}
        >
          Unlock full readiness
        </RNText>
        <RNText
          style={{
            color: '#94A3B8',
            fontSize: 13.5,
            lineHeight: 20,
            marginBottom: spacing[5],
          }}
        >
          Simulations, Scenario Lab, Mistake DNA and the coach — everything you
          need for Aug 14.
        </RNText>

        <View style={{ gap: spacing[3], marginBottom: 'auto' }}>
          {FEATURES.map((f) => (
            <View
              key={f}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing[2] + 2,
              }}
            >
              <CheckIcon color="#F0B429" size={18} />
              <RNText style={{ color: '#FFFFFF', fontSize: 13.5 }}>{f}</RNText>
            </View>
          ))}
        </View>

        <View
          style={{
            flexDirection: 'row',
            gap: spacing[2] + 2,
            marginTop: spacing[5],
            marginBottom: spacing[3],
          }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: '#131C2E',
              borderWidth: 1,
              borderColor: '#1E293B',
              borderRadius: radius.lg,
              padding: spacing[3] + 1,
            }}
          >
            <RNText style={{ color: '#94A3B8', fontSize: 12 }}>Monthly</RNText>
            <RNText
              style={{ color: '#FFFFFF', fontFamily: display700, fontSize: 20 }}
            >
              $19
            </RNText>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: '#131C2E',
              borderWidth: 2,
              borderColor: '#F0B429',
              borderRadius: radius.lg,
              padding: spacing[3] + 1,
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: -9,
                right: 10,
                backgroundColor: '#F0B429',
                paddingVertical: 2,
                paddingHorizontal: 7,
                borderRadius: radius.sm - 2,
              }}
            >
              <RNText
                style={{ color: '#0B1220', fontSize: 9, fontWeight: '700' }}
              >
                SAVE 58%
              </RNText>
            </View>
            <RNText style={{ color: '#F0B429', fontSize: 12 }}>3-month</RNText>
            <RNText
              style={{ color: '#FFFFFF', fontFamily: display700, fontSize: 20 }}
            >
              $39
            </RNText>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {}}
          style={{
            backgroundColor: '#F0B429',
            borderRadius: radius.lg,
            paddingVertical: 16,
            alignItems: 'center',
          }}
        >
          <RNText
            style={{ color: '#0B1220', fontFamily: display700, fontSize: 16 }}
          >
            Start 7-day free trial
          </RNText>
        </Pressable>
        <RNText
          style={{
            color: '#64748B',
            fontSize: 11,
            textAlign: 'center',
            marginTop: spacing[2] + 2,
          }}
        >
          Cancel anytime · not affiliated with PMI
        </RNText>
      </View>
    </SafeAreaView>
  );
}
