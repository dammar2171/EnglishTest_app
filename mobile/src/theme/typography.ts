import { StyleSheet } from 'react-native';

export const FONT = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
} as const;

export const textStyles = StyleSheet.create({
  displayLg: {
    fontFamily: FONT.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.8,
  },
  headlineLg: {
    fontFamily: FONT.semibold,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.7,
  },
  headlineMd: {
    fontFamily: FONT.semibold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.36,
  },
  titleLg: {
    fontFamily: FONT.semibold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  titleMd: {
    fontFamily: FONT.semibold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.08,
  },
  bodyLg: {
    fontFamily: FONT.regular,
    fontSize: 18,
    lineHeight: 28,
  },
  bodyMd: {
    fontFamily: FONT.regular,
    fontSize: 15,
    lineHeight: 24,
  },
  bodySm: {
    fontFamily: FONT.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  labelLg: {
    fontFamily: FONT.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  labelSm: {
    fontFamily: FONT.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.12,
  },
  mono: {
    fontFamily: FONT.mono,
    fontSize: 14,
    lineHeight: 20,
  },
  monoMedium: {
    fontFamily: FONT.monoMedium,
    fontSize: 14,
    lineHeight: 20,
  },
});
