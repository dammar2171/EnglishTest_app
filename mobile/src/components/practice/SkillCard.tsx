import { StyleSheet, Text, View } from 'react-native';
import { SKILL_DESCRIPTIONS, SKILL_LABELS, SKILL_TYPES, TYPE_LABELS } from '../../lib/pte';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';
import type { Skill } from '../../types/models';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { SkillIcon } from '../ui/SkillIcon';

interface SkillCardProps {
  skill: Skill;
  questionCount: number;
  onStart: (skill: Skill) => void;
}

export function SkillCard({ skill, questionCount, onStart }: SkillCardProps) {
  const { colors } = useTheme();
  return (
    <Panel style={styles.card}>
      <View style={styles.top}>
        <SkillIcon skill={skill} size={19} boxed />
        <View style={styles.titleBlock}>
          <Text style={[textStyles.titleMd, { color: colors.foreground }]}>{SKILL_LABELS[skill]}</Text>
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
            {SKILL_DESCRIPTIONS[skill]}
          </Text>
        </View>
      </View>

      <View style={styles.chips}>
        {SKILL_TYPES[skill].map((type) => (
          <Badge key={type} label={TYPE_LABELS[type]} />
        ))}
      </View>

      <Button
        title={
          questionCount === 0
            ? 'No questions yet'
            : `Start practice (${questionCount})`
        }
        disabled={questionCount === 0}
        onPress={() => onStart(skill)}
        style={styles.action}
      />
      {questionCount === 0 && (
        <Text style={[styles.emptyNote, { color: colors.mutedForeground }]}>
          No questions available for this skill yet.
        </Text>
      )}
    </Panel>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  top: {
    flexDirection: 'row',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  action: {
    alignSelf: 'flex-start',
  },
  emptyNote: {
    ...textStyles.bodySm,
    marginTop: -6,
  },
});
