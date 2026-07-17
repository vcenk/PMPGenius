import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_600SemiBold,
} from '@expo-google-fonts/jetbrains-mono';
import {
  SchibstedGrotesk_400Regular,
  SchibstedGrotesk_500Medium,
  SchibstedGrotesk_600SemiBold,
  SchibstedGrotesk_700Bold,
  SchibstedGrotesk_800ExtraBold,
} from '@expo-google-fonts/schibsted-grotesk';
import { useFonts } from 'expo-font';

/** Loads the display (Schibsted Grotesk) and mono (JetBrains Mono) faces. */
export function useAppFonts(): [boolean, Error | null] {
  return useFonts({
    SchibstedGrotesk_400Regular,
    SchibstedGrotesk_500Medium,
    SchibstedGrotesk_600SemiBold,
    SchibstedGrotesk_700Bold,
    SchibstedGrotesk_800ExtraBold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_600SemiBold,
  });
}

/**
 * Maps a token font family + weight to a concrete loaded font. Body/UI text
 * returns `undefined` so React Native uses the native system stack with a plain
 * `fontWeight`. When a named face is returned, callers must NOT also set
 * `fontWeight` (the weight is baked into the face — avoids synthetic bolding).
 */
export function resolveFontFamily(
  family: string,
  weight: string,
): string | undefined {
  if (family === 'Schibsted Grotesk') {
    switch (weight) {
      case '800':
        return 'SchibstedGrotesk_800ExtraBold';
      case '700':
        return 'SchibstedGrotesk_700Bold';
      case '600':
        return 'SchibstedGrotesk_600SemiBold';
      case '500':
        return 'SchibstedGrotesk_500Medium';
      default:
        return 'SchibstedGrotesk_400Regular';
    }
  }
  if (family === 'JetBrains Mono') {
    switch (weight) {
      case '600':
        return 'JetBrainsMono_600SemiBold';
      case '500':
        return 'JetBrainsMono_500Medium';
      default:
        return 'JetBrainsMono_400Regular';
    }
  }
  return undefined;
}
