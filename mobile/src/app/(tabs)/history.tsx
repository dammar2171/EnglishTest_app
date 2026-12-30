import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { getAttemptHistory } from '../../api/attempt.service';
import { getErrorMessage } from '../../api/client';
import { Screen } from '../../components/layout/Screen';
import { EmptyState, ErrorState, LoadingState } from '../../components/states/StateViews';
import { FormError } from '../../components/states/FormError';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Panel } from '../../components/ui/Panel';
import { formatDate, formatDuration } from '../../lib/format';
import { SKILL_LABELS, TYPE_LABELS } from '../../lib/pte';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';
import { SKILLS, type Attempt, type Skill } from '../../types/models';

const PAGE_SIZE = 10;

export default function HistoryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [items, setItems] = useState<Attempt[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [skill, setSkill] = useState<Skill | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(
    async (opts?: { page?: number; refresh?: boolean; skill?: Skill | undefined; append?: boolean }) => {
      const nextPage = opts?.page ?? 1;
      const nextSkill = opts?.skill === undefined && opts?.refresh === undefined && opts?.append === undefined ? skill : opts?.skill;
      const append = opts?.append ?? false;
      if (append) setLoadingMore(true);
      else if (opts?.refresh) setRefreshing(true);
      else setLoading(true);
      setError('');
      try {
        const data = await getAttemptHistory({ page: nextPage, limit: PAGE_SIZE, skill: nextSkill ?? undefined });
        setItems((prev) => (append ? [...prev, ...data.attempts] : data.attempts));
        setPage(data.page);
        setTotalPages(data.totalPages);
      } catch (err: unknown) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [skill],
  );

  useEffect(() => {
    const t = setTimeout(() => { void load({ page: 1, skill: undefined }); }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChangeSkill = (next: Skill | undefined) => {
    setSkill(next);
    setExpanded(null);
    void load({ page: 1, skill: next });
  };

  const onRefresh = () => void load({ page: 1, skill, refresh: true });
  const onLoadMore = () => {
    if (loadingMore || page >= totalPages) return;
    void load({ page: page + 1, skill, append: true });
  };

  return (
    <Screen refreshing={refreshing} onRefresh={onRefresh}>
      <Text style={[textStyles.headlineMd, { color: colors.foreground }]}>History</Text>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
        Review your past practice attempts and feedback.
      </Text>

      <View style={styles.filters}>
        <FilterChip label="All" selected={skill === undefined} onPress={() => onChangeSkill(undefined)} />
        {SKILLS.map((s) => (
          <FilterChip key={s} label={SKILL_LABELS[s]} selected={skill === s} onPress={() => onChangeSkill(s)} />
        ))}
      </View>

      <View style={styles.body}>
        {loading ? (
          <LoadingState message="Loading history..." />
        ) : error && items.length === 0 ? (
          <ErrorState message={error} onRetry={() => void load({ page: 1, skill })} />
        ) : items.length === 0 ? (
          <EmptyState
            title="No attempts yet"
            description="Your completed practice attempts will appear here."
            actionLabel="Start practice"
            onAction={() => router.push('/practice')}
          />
        ) : (
          <View style={styles.list}>
            {error ? <FormError message={error} /> : null}
            {items.map((attempt) => {
              const question = typeof attempt.questionId === 'object' ? attempt.questionId : null;
              const isOpen = expanded === attempt._id;
              return (
                <Pressable key={attempt._id} onPress={() => setExpanded(isOpen ? null : attempt._id)}>
                  <Panel style={styles.card}>
                    <View style={styles.cardTop}>
                      <View style={{ flex: 1 }}>
                        <Text style={[textStyles.titleMd, { color: colors.foreground }]}>
                          {question?.title ?? 'Practice attempt'}
                        </Text>
                        <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
                          {formatDate(attempt.createdAt)}
                          {attempt.timeSpentSec != null ? ` · ${formatDuration(attempt.timeSpentSec) ?? ''}` : ''}
                        </Text>
                      </View>
                      <Badge
                        label={attempt.status === 'scored' ? 'Scored' : attempt.status === 'pending' ? 'Pending' : 'Failed'}
                        variant={attempt.status === 'scored' ? 'success' : attempt.status === 'failed' ? 'destructive' : 'neutral'}
                      />
                    </View>

                    <View style={styles.chips}>
                      <Badge label={SKILL_LABELS[attempt.skill]} variant="primary" />
                      <Badge label={TYPE_LABELS[attempt.type]} />
                    </View>

                    <Text style={[textStyles.labelLg, { color: colors.foreground, marginTop: 8 }]}>
                      {attempt.score != null && attempt.maxScore != null ? `Score: ${attempt.score} / ${attempt.maxScore}` : 'Score: —'}
                    </Text>

                    {isOpen ? (
                      <View style={[styles.details, { borderTopColor: colors.border }]}>
                        {attempt.feedback?.summary ? (
                          <Text style={[textStyles.bodySm, { color: colors.foreground }]}>{attempt.feedback.summary}</Text>
                        ) : null}
                        {attempt.feedback?.transcript ? (
                          <DetailBlock label="Transcript" text={attempt.feedback.transcript} />
                        ) : null}
                        {attempt.feedback?.grammar?.length ? (
                          <DetailList label="Grammar" items={attempt.feedback.grammar} />
                        ) : null}
                        {attempt.feedback?.vocabulary?.length ? (
                          <DetailList label="Vocabulary" items={attempt.feedback.vocabulary} />
                        ) : null}
                        {attempt.feedback?.tips?.length ? (
                          <DetailList label="Tips" items={attempt.feedback.tips} />
                        ) : null}
                        {!attempt.feedback?.summary && !attempt.feedback?.transcript && !attempt.feedback?.tips?.length ? (
                          <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>No feedback details for this attempt.</Text>
                        ) : null}
                        {question?._id ? (
                          <Button
                            title="Practice this question again"
                            variant="outline"
                            compact
                            onPress={() => router.push(`/practice/${attempt.skill}/${question._id}`)}
                            style={{ alignSelf: 'flex-start', marginTop: 6 }}
                          />
                        ) : null}
                      </View>
                    ) : (
                      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 6 }]}>Tap to view details</Text>
                    )}
                  </Panel>
                </Pressable>
              );
            })}

            {page < totalPages ? (
              <Button title={loadingMore ? 'Loading...' : 'Load more'} variant="outline" onPress={onLoadMore} loading={loadingMore} />
            ) : null}
          </View>
        )}
      </View>
    </Screen>
  );
}

function FilterChip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        { backgroundColor: selected ? colors.primaryContainer : colors.card, borderColor: selected ? colors.primary : colors.border },
      ]}
    >
      <Text style={[textStyles.labelSm, { color: selected ? colors.primaryContainerForeground : colors.mutedForeground }]}>{label}</Text>
    </Pressable>
  );
}

function DetailBlock({ label, text }: { label: string; text: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: 4 }}>
      <Text style={[textStyles.labelLg, { color: colors.foreground }]}>{label}</Text>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>{text}</Text>
    </View>
  );
}

function DetailList({ label, items }: { label: string; items: string[] }) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: 4 }}>
      <Text style={[textStyles.labelLg, { color: colors.foreground }]}>{label}</Text>
      {items.map((item, i) => (
        <Text key={i} style={[textStyles.bodySm, { color: colors.mutedForeground }]}>• {item}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  body: { marginTop: 16 },
  list: { gap: 12 },
  card: { gap: 8 },
  cardTop: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  details: { gap: 10, marginTop: 10, paddingTop: 10, borderTopWidth: 1 },
});
