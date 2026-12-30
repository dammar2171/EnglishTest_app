import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatDate } from '../../lib/format';
import { SKILL_LABELS, TYPE_LABELS } from '../../lib/pte';
import { radius } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';
import type { Attempt } from '../../types/models';
import { Badge, type BadgeVariant } from '../ui/Badge';
import { Panel } from '../ui/Panel';

const STATUS: Record<Attempt['status'], { label: string; variant: BadgeVariant }> = {
  scored: { label: 'Scored', variant: 'secondary' },
  pending: { label: 'Pending', variant: 'neutral' },
  failed: { label: 'Failed', variant: 'destructive' },
};

interface RecentAttemptsProps {
  attempts: Attempt[];
  onViewAll: () => void;
  onSelect: (attempt: Attempt) => void;
}

export function RecentAttempts({ attempts, onViewAll, onSelect }: RecentAttemptsProps) {
  const { colors } = useTheme();
  return (
    <Panel>
      <View style={styles.header}>
        <Text style={[textStyles.titleLg, { color: colors.foreground }]}>Recent attempts</Text>
        <Pressable onPress={onViewAll} hitSlop={8}>
          <Text style={[textStyles.labelLg, { color: colors.primary }]}>View all</Text>
        </Pressable>
      </View>

      <View style={styles.list}>
        {attempts.map((attempt) => {
          const question = typeof attempt.questionId === 'object' ? attempt.questionId : null;
          return (
            <Pressable
              key={attempt._id}
              onPress={() => onSelect(attempt)}
              style={({ pressed }) => [
                styles.row,
                {
                  backgroundColor: colors.surfaceLow,
                  borderColor: colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View style={styles.info}>
                <Text style={[textStyles.titleMd, { color: colors.foreground }]} numberOfLines={1}>
                  {question?.title ?? TYPE_LABELS[attempt.type]}
                </Text>
                <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
                  {SKILL_LABELS[attempt.skill]} · {formatDate(attempt.createdAt)}
                </Text>
                <View style={styles.badges}>
                  <Badge label={STATUS[attempt.status].label} variant={STATUS[attempt.status].variant} />
                  {attempt.status === 'scored' && attempt.maxScore != null && (
                    <Text style={[styles.score, { color: colors.foreground }]}>
                      {attempt.score ?? 0} / {attempt.maxScore}
                    </Text>
                  )}
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
            </Pressable>
          );
        })}
      </View>
    </Panel>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  list: {
    gap: 8,
    marginTop: 14,
  },
  row: {
    alignItems: 'center',
    borderRadius: radius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    padding: 12,
  },
  info: {
    flex: 1,
  },
  badges: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
  },
  score: {
    ...textStyles.labelLg,
    fontFamily: FONT.monoMedium,
  },
});
