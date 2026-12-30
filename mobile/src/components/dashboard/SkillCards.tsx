import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';
import type { Summary } from '../../types/models';
import { Panel } from '../ui/Panel';
import { SkillIcon } from '../ui/SkillIcon';
import { SKILL_LABELS } from '../../lib/pte';

export function SkillCards({ skills }: { skills: Summary['skills'] }) {
  const { colors } = useTheme();
  return (
    <View style={styles.grid}>
      {skills.map(({ skill, performance, totalAttempts }) => (
        <Panel key={skill} style={styles.card}>
          <View style={styles.top}>
            <SkillIcon skill={skill} size={17} boxed />
            <Text style={[styles.score, { color: colors.mutedForeground }]}>
              {performance === null ? 'No score' : `${performance}%`}
            </Text>
          </View>
          <Text style={[textStyles.titleMd, { color: colors.foreground, marginTop: 12 }]}>
            {SKILL_LABELS[skill]}
          </Text>
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
            {totalAttempts} {totalAttempts === 1 ? 'attempt' : 'attempts'}
          </Text>
        </Panel>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    flexBasis: '48%',
    flexGrow: 1,
  },
  top: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  score: {
    ...textStyles.labelLg,
    fontFamily: FONT.monoMedium,
  },
});
