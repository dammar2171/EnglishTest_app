import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAudioRecorder, AudioModule, RecordingPresets, setAudioModeAsync } from 'expo-audio';
import { getAttemptById, submitAttempt, submitAudioAttempt } from '../../../api/attempt.service';
import { getErrorMessage } from '../../../api/client';
import { getQuestionById } from '../../../api/question.service';
import { Screen } from '../../../components/layout/Screen';
import { FormError } from '../../../components/states/FormError';
import { ErrorState, LoadingState } from '../../../components/states/StateViews';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Panel } from '../../../components/ui/Panel';
import { SkillIcon } from '../../../components/ui/SkillIcon';
import { formatCountdown, isTimeRunningLow, QUESTION_TIME_LIMITS_SEC, SKILL_LABELS, TYPE_LABELS } from '../../../lib/pte';
import { useTheme } from '../../../theme/ThemeProvider';
import { FONT, textStyles } from '../../../theme/typography';
import type { Attempt, Question } from '../../../types/models';

export default function QuestionWorkspaceScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { questionId } = useLocalSearchParams<{ skill: string; questionId: string }>();
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState<Attempt | null>(null);

  const [selectedOption, setSelectedOption] = useState('');
  const [order, setOrder] = useState<string[]>([]);
  const [text, setText] = useState('');

  const [recordingUri, setRecordingUri] = useState<string | null>(null);
  const [recordingBusy, setRecordingBusy] = useState(false);
  const [recordingError, setRecordingError] = useState('');

  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const startedAt = useRef(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const submittedRef = useRef(false);

  const load = useCallback(async () => {
    if (!questionId) return;
    setLoading(true);
    setError('');
    try {
      const q = await getQuestionById(questionId);
      setQuestion(q);
      setSelectedOption('');
      setOrder(q.options?.map((o) => o.id) ?? []);
      setText('');
      setRecordingUri(null);
      setRecordingError('');
      setResult(null);
      setSubmitError('');
      submittedRef.current = false;
      startedAt.current = Date.now();
      const limit = QUESTION_TIME_LIMITS_SEC[q.type];
      setTimeLeft(limit ?? null);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [questionId]);

  useEffect(() => {
    const t = setTimeout(() => { void load(); }, 0);
    return () => clearTimeout(t);
  }, [load]);

  const canSubmit = useMemo(() => {
    if (!question) return false;
    if (question.type === 'MCQ_SINGLE') return !!selectedOption;
    if (question.type === 'REORDER_PARAGRAPHS') return order.length > 0;
    if (question.type === 'WRITE_FROM_DICTATION' || question.type === 'ESSAY') return text.trim().length > 0;
    if (question.type === 'READ_ALOUD') return !!recordingUri;
    return false;
  }, [question, selectedOption, order, text, recordingUri]);

  const elapsedSec = () => Math.max(0, Math.round((Date.now() - startedAt.current) / 1000));

  const pollAttempt = useCallback(async (id: string) => {
    for (let i = 0; i < 15; i++) {
      await new Promise((r) => setTimeout(r, 1500));
      const latest = await getAttemptById(id);
      if (latest.status !== 'pending') return latest;
    }
    return getAttemptById(id);
  }, []);

  const doSubmit = useCallback(async (auto = false) => {
    if (!question || submittedRef.current) return;
    if (!auto && !canSubmit) return;
    submittedRef.current = true;
    setSubmitting(true);
    setSubmitError('');
    try {
      const timeSpentSec = elapsedSec();
      let attempt: Attempt;
      if (question.type === 'READ_ALOUD') {
        if (!recordingUri) throw new Error('Please record your answer first.');
        attempt = await submitAudioAttempt({ questionId: question._id, audioUri: recordingUri, timeSpentSec });
      } else {
        const answer =
          question.type === 'MCQ_SINGLE'
            ? { optionId: selectedOption }
            : question.type === 'REORDER_PARAGRAPHS'
              ? { order }
              : { text: text.trim() };
        attempt = await submitAttempt({ questionId: question._id, answer, timeSpentSec });
      }

      if (attempt.status === 'pending') {
        attempt = await pollAttempt(attempt._id);
      }
      setResult(attempt);
    } catch (err: unknown) {
      submittedRef.current = false;
      setSubmitError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }, [question, canSubmit, recordingUri, selectedOption, order, text, pollAttempt]);

  // countdown
  useEffect(() => {
    if (timeLeft == null || result || loading || !question) return;
    if (timeLeft <= 0) {
      const id = setTimeout(() => { void doSubmit(true); }, 0);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setTimeLeft((t) => (t == null ? t : t - 1)), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, result, loading, question, doSubmit]);

  const move = (index: number, dir: -1 | 1) => {
    setOrder((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
  };

  const startRecording = async () => {
    setRecordingError('');
    setRecordingBusy(true);
    try {
      const perm = await AudioModule.requestRecordingPermissionsAsync();
      if (!perm.granted) {
        setRecordingError('Microphone permission is required to record.');
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setRecordingUri(null);
    } catch (err: unknown) {
      setRecordingError(getErrorMessage(err));
    } finally {
      setRecordingBusy(false);
    }
  };

  const stopRecording = async () => {
    setRecordingError('');
    setRecordingBusy(true);
    try {
      await recorder.stop();
      const uri = recorder.uri;
      if (uri) setRecordingUri(uri);
      await setAudioModeAsync({ allowsRecording: false });
    } catch (err: unknown) {
      setRecordingError(getErrorMessage(err));
    } finally {
      setRecordingBusy(false);
    }
  };

  const limit = question ? QUESTION_TIME_LIMITS_SEC[question.type] : undefined;
  const lowTime = timeLeft != null && limit != null ? isTimeRunningLow(timeLeft, limit) : false;

  if (loading) return <Screen><LoadingState message="Loading question..." /></Screen>;
  if (error || !question) {
    return (
      <Screen>
        <ErrorState message={error || 'Question not found.'} onRetry={() => void load()} />
        <Button title="Back" variant="outline" onPress={() => router.back()} style={{ marginTop: 12 }} />
      </Screen>
    );
  }

  if (result) {
    return (
      <Screen>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backLink}>
          <Ionicons name="arrow-back" size={18} color={colors.mutedForeground} />
          <Text style={[textStyles.labelLg, { color: colors.mutedForeground }]}>Back to questions</Text>
        </Pressable>

        <Text style={[textStyles.headlineMd, { color: colors.foreground, marginTop: 16 }]}>Result</Text>
        <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>{question.title}</Text>

        <Panel style={{ marginTop: 16, gap: 10 }}>
          <View style={styles.rowBetween}>
            <Text style={[textStyles.titleMd, { color: colors.foreground }]}>Score</Text>
            <Badge
              label={result.status === 'scored' ? 'Scored' : result.status === 'pending' ? 'Pending' : 'Failed'}
              variant={result.status === 'scored' ? 'success' : result.status === 'failed' ? 'destructive' : 'neutral'}
            />
          </View>
          <Text style={[textStyles.headlineLg, { color: colors.foreground }]}>
            {result.score != null && result.maxScore != null ? `${result.score} / ${result.maxScore}` : '—'}
          </Text>
          {result.timeSpentSec != null ? (
            <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>Time: {result.timeSpentSec}s</Text>
          ) : null}
          {result.feedback?.summary ? (
            <Text style={[textStyles.bodySm, { color: colors.foreground }]}>{result.feedback.summary}</Text>
          ) : null}
          {result.feedback?.transcript ? (
            <View style={{ gap: 4 }}>
              <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Transcript</Text>
              <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>{result.feedback.transcript}</Text>
            </View>
          ) : null}
          {result.feedback?.grammar?.length ? (
            <View style={{ gap: 4 }}>
              <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Grammar</Text>
              {result.feedback.grammar.map((g, i) => (
                <Text key={i} style={[textStyles.bodySm, { color: colors.mutedForeground }]}>• {g}</Text>
              ))}
            </View>
          ) : null}
          {result.feedback?.vocabulary?.length ? (
            <View style={{ gap: 4 }}>
              <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Vocabulary</Text>
              {result.feedback.vocabulary.map((v, i) => (
                <Text key={i} style={[textStyles.bodySm, { color: colors.mutedForeground }]}>• {v}</Text>
              ))}
            </View>
          ) : null}
          {result.feedback?.tips?.length ? (
            <View style={{ gap: 4 }}>
              <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Tips</Text>
              {result.feedback.tips.map((t, i) => (
                <Text key={i} style={[textStyles.bodySm, { color: colors.mutedForeground }]}>• {t}</Text>
              ))}
            </View>
          ) : null}
          {result.status === 'failed' ? (
            <Text style={[textStyles.bodySm, { color: colors.destructive }]}>
              Scoring failed. Your answer was saved.
            </Text>
          ) : null}
        </Panel>

        <View style={{ gap: 10, marginTop: 16 }}>
          <Button title="Back to questions" onPress={() => router.back()} />
          <Button title="Go to dashboard" variant="outline" onPress={() => router.replace('/dashboard')} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backLink}>
        <Ionicons name="arrow-back" size={18} color={colors.mutedForeground} />
        <Text style={[textStyles.labelLg, { color: colors.mutedForeground }]}>Back</Text>
      </Pressable>

      <View style={[styles.titleRow, { marginTop: 14 }]}>
        <SkillIcon skill={question.skill} size={18} boxed />
        <View style={{ flex: 1 }}>
          <Text style={[textStyles.labelSm, { color: colors.primary }]}>{SKILL_LABELS[question.skill].toUpperCase()}</Text>
          <Text style={[textStyles.headlineMd, { color: colors.foreground, marginTop: 2 }]}>{question.title}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Badge label={TYPE_LABELS[question.type]} />
        {timeLeft != null ? (
          <Text style={[textStyles.labelLg, { color: lowTime ? colors.destructive : colors.mutedForeground }]}>
            {formatCountdown(timeLeft)}
          </Text>
        ) : null}
      </View>

      <Panel style={{ marginTop: 16, gap: 10 }}>
        <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Prompt</Text>
        <Text style={[textStyles.bodyMd, { color: colors.foreground }]}>{question.prompt}</Text>
        {question.content?.passage ? (
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>{question.content.passage}</Text>
        ) : null}
        {question.content?.text ? (
          <View style={{ marginTop: 4, gap: 4 }}>
            <Text style={[textStyles.labelSm, { color: colors.mutedForeground }]}>TEXT TO READ</Text>
            <Text style={[textStyles.bodyMd, { color: colors.foreground }]}>{question.content.text}</Text>
          </View>
        ) : null}
        {question.content?.audioUrl ? (
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>
            Audio is available for this question on web. (In-app playback can be added next.)
          </Text>
        ) : null}
      </Panel>

      <View style={{ marginTop: 16, gap: 12 }}>
        {question.type === 'MCQ_SINGLE' ? (
          <Panel style={{ gap: 10 }}>
            <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Choose one answer</Text>
            {(question.options ?? []).map((opt) => {
              const selected = selectedOption === opt.id;
              return (
                <Pressable
                  key={opt.id}
                  onPress={() => setSelectedOption(opt.id)}
                  style={[
                    styles.option,
                    { borderColor: selected ? colors.primary : colors.border, backgroundColor: selected ? colors.primaryContainer : colors.card },
                  ]}
                >
                  <Text style={[textStyles.labelLg, { color: selected ? colors.primaryContainerForeground : colors.foreground }]}>
                    {opt.id.toUpperCase()}.
                  </Text>
                  <Text style={[textStyles.bodySm, { color: selected ? colors.primaryContainerForeground : colors.foreground, flex: 1 }]}>
                    {opt.text}
                  </Text>
                </Pressable>
              );
            })}
          </Panel>
        ) : null}

        {question.type === 'REORDER_PARAGRAPHS' ? (
          <Panel style={{ gap: 10 }}>
            <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Arrange in the correct order</Text>
            {order.map((id, index) => {
              const opt = (question.options ?? []).find((o) => o.id === id);
              return (
                <View key={id} style={[styles.reorderRow, { borderColor: colors.border, backgroundColor: colors.card }]}>
                  <Text style={[textStyles.labelLg, { color: colors.mutedForeground, width: 22 }]}>{index + 1}.</Text>
                  <Text style={[textStyles.bodySm, { color: colors.foreground, flex: 1 }]}>{opt?.text ?? id}</Text>
                  <View style={styles.reorderBtns}>
                    <Pressable onPress={() => move(index, -1)} disabled={index === 0} hitSlop={6} style={styles.iconBtn}>
                      <Ionicons name="arrow-up" size={18} color={index === 0 ? colors.border : colors.foreground} />
                    </Pressable>
                    <Pressable onPress={() => move(index, 1)} disabled={index === order.length - 1} hitSlop={6} style={styles.iconBtn}>
                      <Ionicons name="arrow-down" size={18} color={index === order.length - 1 ? colors.border : colors.foreground} />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </Panel>
        ) : null}

        {(question.type === 'WRITE_FROM_DICTATION' || question.type === 'ESSAY') ? (
          <Panel style={{ gap: 8 }}>
            <Text style={[textStyles.labelLg, { color: colors.foreground }]}>
              {question.type === 'ESSAY' ? 'Your essay' : 'Your answer'}
            </Text>
            <TextInput
              multiline
              value={text}
              onChangeText={setText}
              placeholder={question.type === 'ESSAY' ? 'Write your essay here...' : 'Type what you heard...'}
              placeholderTextColor={colors.mutedForeground}
              style={[
                styles.textArea,
                { color: colors.foreground, borderColor: colors.input, backgroundColor: colors.background, minHeight: question.type === 'ESSAY' ? 180 : 110 },
              ]}
              textAlignVertical="top"
            />
            <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>{text.trim().length} characters</Text>
          </Panel>
        ) : null}

        {question.type === 'READ_ALOUD' ? (
          <Panel style={{ gap: 12 }}>
            <Text style={[textStyles.labelLg, { color: colors.foreground }]}>Record your reading</Text>
            <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>
              Read the text above clearly. Then stop and submit.
            </Text>
            <View style={styles.recordRow}>
              {!recorder.isRecording ? (
                <Button title={recordingUri ? 'Record again' : 'Start recording'} onPress={() => void startRecording()} loading={recordingBusy} />
              ) : (
                <Button title="Stop recording" variant="destructive" onPress={() => void stopRecording()} loading={recordingBusy} />
              )}
              {recorder.isRecording ? <Badge label="Recording..." variant="destructive" /> : null}
              {!recorder.isRecording && recordingUri ? <Badge label="Recording ready" variant="success" /> : null}
            </View>
            {recordingError ? <FormError message={recordingError} /> : null}
          </Panel>
        ) : null}

        {submitError ? <FormError message={submitError} /> : null}

        <Button
          title={submitting ? 'Submitting...' : 'Submit answer'}
          onPress={() => void doSubmit(false)}
          loading={submitting}
          disabled={!canSubmit || submitting}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backLink: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  titleRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  option: { borderWidth: 1, borderRadius: 10, padding: 12, flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  reorderRow: { borderWidth: 1, borderRadius: 10, padding: 10, flexDirection: 'row', gap: 8, alignItems: 'center' },
  reorderBtns: { flexDirection: 'row', gap: 2 },
  iconBtn: { padding: 4 },
  textArea: { borderWidth: 1, borderRadius: 10, padding: 12, fontFamily: FONT.regular, fontSize: 14, lineHeight: 21 },
  recordRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
});