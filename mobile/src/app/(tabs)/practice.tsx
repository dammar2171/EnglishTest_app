import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { getErrorMessage } from '../../api/client';
import { getQuestions } from '../../api/question.service';
import { Screen } from '../../components/layout/Screen';
import { SkillCard } from '../../components/practice/SkillCard';
import { EmptyState, ErrorState, LoadingState } from '../../components/states/StateViews';
import { SKILLS, type Skill } from '../../types/models';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';

export default function PracticeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [counts, setCounts] = useState<Record<Skill, number> | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const questions = await getQuestions();
      const next = Object.fromEntries(SKILLS.map((skill) => [skill, 0])) as Record<Skill, number>;
      for (const question of questions) next[question.skill] += 1;
      setCounts(next);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => { void load(); }, 0);
    return () => clearTimeout(t);
  }, [load]);

  const total = counts ? SKILLS.reduce((sum, skill) => sum + counts[skill], 0) : 0;

  return (
    <Screen refreshing={refreshing} onRefresh={() => void load(true)}>
      <Text style={[textStyles.headlineMd, { color: colors.foreground }]}>Practice</Text>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
        Choose a skill to start a focused session.
      </Text>

      <View style={styles.body}>
        {loading ? (
          <LoadingState message="Loading skills..." />
        ) : error && !counts ? (
          <ErrorState message={error} onRetry={() => void load()} />
        ) : total === 0 ? (
          <EmptyState
            title="No questions available"
            description="Questions will appear here once they are added."
            actionLabel="Try again"
            onAction={() => void load()}
          />
        ) : (
          <View style={styles.list}>
            {SKILLS.map((skill) => (
              <SkillCard
                key={skill}
                skill={skill}
                questionCount={counts?.[skill] ?? 0}
                onStart={(selected) => router.push(`/practice/${selected}`)}
              />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    marginTop: 20,
  },
  list: {
    gap: 12,
  },
});
