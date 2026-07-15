import {
  elevation,
  lightTheme,
  radius,
  spacing,
  typography,
} from '@pmpgenius/design-tokens';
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
          Expo Router, strict TypeScript, and the shared design system are
          wired. Product features begin in the next phase.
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
    backgroundColor: lightTheme.backgroundBase,
    justifyContent: 'center',
    padding: spacing[6],
  },
  card: {
    backgroundColor: lightTheme.backgroundRaised,
    borderColor: lightTheme.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing[4],
    padding: spacing[6],
    ...elevation.md,
  },
  eyebrow: {
    color: lightTheme.brand,
    fontSize: typography.eyebrow.fontSize,
    fontWeight: typography.eyebrow.weight,
    letterSpacing: typography.eyebrow.letterSpacing,
    lineHeight: typography.eyebrow.lineHeight,
  },
  title: {
    color: lightTheme.textPrimary,
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.weight,
    letterSpacing: typography.h1.letterSpacing,
    lineHeight: typography.h1.lineHeight,
  },
  body: {
    color: lightTheme.textSecondary,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
  },
  status: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[2],
    minHeight: 44,
  },
  statusDot: {
    backgroundColor: lightTheme.success,
    borderRadius: radius.pill,
    height: 10,
    width: 10,
  },
  statusText: {
    color: lightTheme.textPrimary,
    fontSize: typography.small.fontSize,
    lineHeight: typography.small.lineHeight,
  },
});
