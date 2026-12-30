import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';
import { SKILL_LABELS, TYPE_LABELS } from '../../lib/pte';
import type { Recommendation, Skill, Summary } from '../../types/models';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';

interface FocusCardsProps {
  summary: Summary;
  recommendations: Recommendation[];
  onPractice: (skill: Skill, questionId: string) => void;
}

export function FocusCards({ summary, recommendations, onPractice }: FocusCardsProps) {
  const { colors } = useTheme();
  const weak = summary.skills.filter((item) => summary.weakSkills.includes(item.skill));

  return (
    <View style={styles.stack}>
      <Panel style={styles.card}>
        <Text style={[textStyles.titleLg, { color: colors.foreground }]}>Weak skills</Text>
        {weak.length === 0 ? (
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 10 }]}>
            No scored skill is below 60%.
          </Text>
        ) : (
          <View style={styles.list}>
            {weak.map(({ skill, performance }) => (
              <View
                key={skill}
                style={[
                  styles.row,
                  { backgroundColor: colors.surfaceLow, borderColor: colors.border },
                ]}
              >
                <Text style={[textStyles.titleMd, { color: colors.foreground }]}>
                  {SKILL_LABELS[skill]}
                </Text>
                <Text style={[styles.score, { color: colors.foreground }]}>
                  {performance}%
                </Text>
              </View>
            ))}
          </View>
        )}
      </Panel>

      <Panel style={styles.card}>
        <Text style={[textStyles.titleLg, { color: colors.foreground }]}>Recommended for you</Text>
        {recommendations.length === 0 ? (
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 10 }]}>
            No recommendations yet. Complete a few attempts to get personalized suggestions.
          </Text>
        ) : (
          <View style={styles.list}>
            {recommendations.map(({ skill, reason, question }) => (
              <View
                key={question._id}
                style={[
                  styles.item,
                  { backgroundColor: colors.surfaceLow, borderColor: colors.border },
                ]}
              >
                <View style={styles.itemText}>
                  <Text style={[textStyles.titleMd, { color: colors.foreground }]}>
                    {TYPE_LABELS[question.type]}
                  </Text>
                  <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
                    {question.title}
                  </Text>
                  <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
                    {reason}
                  </Text>
                </View>
                <Button
                  title="Practise"
                  variant="outline"
                  compact
                  onPress={() => onPractice(skill, question._id)}
                />
              </View>
            ))}
          </View>
        )}
      </Panel>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: 12,
  },
  card: {
    gap: 4,
  },
  list: {
    gap: 8,
    marginTop: 12,
  },
  row: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
  },
  item: {
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 12,
  },
  itemText: {
    flex: 1,
  },
  score: {
    ...textStyles.labelLg,
    fontFamily: FONT.monoMedium,
  },
});
