import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radius } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';

const FEATURES = [
  { icon: 'layers-outline', title: 'Practise by skill', description: 'Focused drills for Speaking, Writing, Reading, and Listening.' },
  { icon: 'stats-chart-outline', title: 'Track progress', description: 'Monitor readiness scores across all four skills.' },
  { icon: 'sparkles-outline', title: 'AI essay feedback', description: 'Instant scoring and grammar breakdown after every response.' },
] as const;

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  const { colors, isDark, toggleMode } = useTheme();
  const heroForeground = '#ffffff';

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={[styles.root, { backgroundColor: colors.surfaceLow }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.grow}>
          <View style={[styles.hero, { backgroundColor: colors.primary }]}>
            <SafeAreaView edges={['top']} style={styles.heroTop}>
              <View style={styles.brandRow}>
                <View style={[styles.logo, { backgroundColor: heroForeground }]}>
                  <Ionicons name="compass" size={18} color={colors.primary} />
                </View>
                <Text style={[textStyles.titleMd, { color: heroForeground }]}>PrepPath</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                onPress={toggleMode}
                hitSlop={8}
                style={styles.themeButton}
              >
                <Ionicons
                  name={isDark ? 'sunny-outline' : 'moon-outline'}
                  size={18}
                  color={heroForeground}
                />
              </Pressable>
            </SafeAreaView>

            <Text style={[styles.heroTitle, { color: heroForeground }]}>
              Structured PTE Academic prep, built for focus
            </Text>
            <Text style={[styles.heroSubtitle, { color: 'rgba(255,255,255,0.82)' }]}>
              Start practising all four skills in a calm, distraction-free workspace.
            </Text>

            <View style={styles.features}>
              {FEATURES.map((feature) => (
                <View key={feature.title} style={styles.featureRow}>
                  <View style={styles.featureIcon}>
                    <Ionicons name={feature.icon} size={16} color={heroForeground} />
                  </View>
                  <View style={styles.featureText}>
                    <Text style={[textStyles.labelLg, { color: heroForeground }]}>
                      {feature.title}
                    </Text>
                    <Text style={[styles.featureDescription, { color: 'rgba(255,255,255,0.75)' }]}>
                      {feature.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.formArea}>
            <View style={styles.formContainer}>{children}</View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  grow: {
    flexGrow: 1,
  },
  hero: {
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  heroTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
  },
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  logo: {
    alignItems: 'center',
    borderRadius: radius.md,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  themeButton: {
    padding: 6,
  },
  heroTitle: {
    fontFamily: FONT.bold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.4,
    marginTop: 20,
  },
  heroSubtitle: {
    fontFamily: FONT.regular,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  features: {
    gap: 10,
    marginTop: 18,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 10,
  },
  featureIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(49,35,139,0.45)',
    borderRadius: radius.md,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  featureText: {
    flex: 1,
  },
  featureDescription: {
    fontFamily: FONT.regular,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  formArea: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  formContainer: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 390,
  },
});
