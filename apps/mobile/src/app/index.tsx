import { colors, radius, spacing } from '@pmpgenius/design-tokens';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.eyebrow}>
          MOBILE BOOTSTRAP
        </Text>
        <Text accessibilityRole="header" style={styles.title}>
          Learning shell ready
        </Text>
        <Text style={styles.body}>
          Expo Router, strict TypeScript, and shared design tokens are wired.
          Product features begin in the next phase.
        </Text>
        <View
          accessibilityLabel="Bootstrap status: ready"
          style={styles.status}
        >
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>
            Ready for the first vertical slice
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface[50],
    justifyContent: 'center',
    padding: spacing[6],
  },
  card: {
    backgroundColor: colors.surface[0],
    borderColor: colors.surface[100],
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing[4],
    padding: spacing[6],
  },
  eyebrow: {
    color: colors.brand[700],
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
  title: {
    color: colors.ink[950],
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 34,
  },
  body: {
    color: colors.ink[600],
    fontSize: 16,
    lineHeight: 24,
  },
  status: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[2],
    minHeight: 44,
  },
  statusDot: {
    backgroundColor: colors.success[600],
    borderRadius: radius.full,
    height: 10,
    width: 10,
  },
  statusText: {
    color: colors.ink[800],
    fontSize: 14,
    lineHeight: 20,
  },
});
