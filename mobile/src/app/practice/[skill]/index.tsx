import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getErrorMessage } from '../../../api/client';
import { getQuestions } from '../../../api/question.service';
import { Screen } from '../../../components/layout/Screen';
import { EmptyState, ErrorState, LoadingState } from '../../../components/states/StateViews';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Panel } from '../../../components/ui/Panel';
import { SkillIcon } from '../../../components/ui/SkillIcon';
import { SKILL_LABELS, TYPE_LABELS } from '../../../lib/pte';
import { useTheme } from '../../../theme/ThemeProvider';
import { textStyles } from '../../../theme/typography';
import { SKILLS, type Question, type Skill } from '../../../types/models';

export default function QuestionListScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ skill: string }>();
  const { colors } = useTheme();
  const skill = params.skill as Skill;
  const validSkill = SKILLS.includes(skill);

  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(validSkill);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    async (refresh = false) => {
      if (!validSkill) return;
      if (refresh) setRefreshing(true);
      else setLoading(true);
      setError('');
      try {
        setQuestions(await getQuestions({ skill }));
      } catch (err: unknown) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [skill, validSkill],
  );

  useEffect(() => {
    const t = setTimeout(() => { void load(); }, 0);
    return () => clearTimeout(t);
  }, [load]);

  if (!validSkill) {
    return (
      <Screen>
        <ErrorState message="Invalid skill selection." />
        <Button title="Back to practice" onPress={() => router.replace('/practice')} style={styles.back} />
      </Screen>
    );
  }

  return (
    <Screen refreshing={refreshing} onRefresh={() => void load(true)}>
      <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backLink}>
        <Ionicons name="arrow-back" size={18} color={colors.mutedForeground} />
        <Text style={[textStyles.labelLg, { color: colors.mutedForeground }]}>Practice</Text>
      </Pressable>

      <View style={styles.titleRow}>
        <SkillIcon skill={skill} size={19} boxed />
        <View style={styles.titleText}>
          <Text style={[textStyles.labelSm, { color: colors.primary }]}>PRACTICE</Text>
          <Text style={[textStyles.headlineMd, { color: colors.foreground, marginTop: 2 }]}>
            {SKILL_LABELS[skill]}
          </Text>
        </View>
      </View>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 6 }]}>
        Pick a question to begin.
      </Text>

      <View style={styles.body}>
        {loading ? (
          <LoadingState message="Loading questions..." />
        ) : error && !questions ? (
          <ErrorState message={error} onRetry={() => void load()} />
        ) : !questions || questions.length === 0 ? (
          <EmptyState
            title="No questions available"
            description="No questions available for this skill yet."
            actionLabel="Try again"
            onAction={() => void load()}
          />
        ) : (
          <View style={styles.list}>
            {questions.map((question) => (
              <Panel key={question._id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={[textStyles.titleMd, { color: colors.foreground, flex: 1 }]}>
                    {question.title}
                  </Text>
                  <Badge label={TYPE_LABELS[question.type]} />
                </View>
                <Text
                  style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 6 }]}
                  numberOfLines={2}
                >
                  {question.prompt}
                </Text>
                <Button
                  title="Start"
                  compact
                  onPress={() => router.push(`/practice/${skill}/${question._id}`)}
                  style={styles.start}
                />
              </Panel>
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {
    marginTop: 16,
  },
  backLink: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  titleRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  titleText: {
    flex: 1,
  },
  body: {
    marginTop: 20,
  },
  list: {
    gap: 12,
  },
  card: {
    gap: 4,
  },
  cardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  start: {
    alignSelf: 'flex-start',
    marginTop: 12,
  },
});
