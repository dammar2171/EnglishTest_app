import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';
import type { Summary } from '../../types/models';
import { Panel } from '../ui/Panel';

const STATS = [
  { key: 'performance', label: 'Performance', note: 'Latest scored answers', icon: 'trending-up-outline' },
  { key: 'completion', label: 'Completion', note: 'Questions tried', icon: 'checkmark-circle-outline' },
  { key: 'attempts', label: 'Total attempts', note: 'All submissions', icon: 'document-text-outline' },
] as const;

export function StatCards({ overall }: { overall: Summary['overall'] }) {
  const { colors } = useTheme();
  const values: Record<(typeof STATS)[number]['key'], string> = {
    performance: overall.performance === null ? '—' : `${overall.performance}%`,
    completion: `${overall.completion}%`,
    attempts: String(overall.totalAttempts),
  };

  return (
    <View style={styles.row}>
      {STATS.map((stat) => (
        <Panel key={stat.key} style={styles.card}>
          <Ionicons name={stat.icon} size={17} color={colors.primary} />
          <Text style={[styles.value, { color: colors.foreground }]}>{values[stat.key]}</Text>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>{stat.label}</Text>
          <Text style={[styles.note, { color: colors.mutedForeground }]}>{stat.note}</Text>
        </Panel>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  card: {
    flex: 1,
    gap: 4,
    padding: 12,
  },
  value: {
    ...textStyles.titleLg,
    fontFamily: FONT.semibold,
    marginTop: 4,
  },
  label: {
    ...textStyles.labelSm,
  },
  note: {
    fontFamily: FONT.regular,
    fontSize: 11,
    lineHeight: 15,
  },
});
