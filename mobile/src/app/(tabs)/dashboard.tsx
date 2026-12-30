import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getRecentAttempts } from '../../api/attempt.service';
import { getErrorMessage } from '../../api/client';
import { getRecommendations, getSummary, getTrend } from '../../api/progress.service';
import { FocusCards } from '../../components/dashboard/FocusCards';
import { RecentAttempts } from '../../components/dashboard/RecentAttempts';
import { SkillCards } from '../../components/dashboard/SkillCards';
import { StatCards } from '../../components/dashboard/StatCards';
import { TrendBars } from '../../components/dashboard/TrendBars';
import { Screen } from '../../components/layout/Screen';
import { EmptyState, ErrorState, LoadingState } from '../../components/states/StateViews';
import { FormError } from '../../components/states/FormError';
import { Avatar } from '../../components/ui/Avatar';
import { useAuthStore } from '../../store/auth.store';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';
import type { Attempt, Recommendation, Summary, TrendPoint } from '../../types/models';

interface DashboardData {
  summary: Summary;
  trend: TrendPoint[];
  recommendations: Recommendation[];
  attempts: Attempt[];
}

export default function DashboardScreen() {
  const router = useRouter();
  const { colors, isDark, toggleMode } = useTheme();
  const user = useAuthStore((state) => state.user);
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const [summary, trend, recommendations, attempts] = await Promise.all([
        getSummary(),
        getTrend(),
        getRecommendations(),
        getRecentAttempts(),
      ]);
      setData({ summary, trend, recommendations, attempts });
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

  const renderSections = (current: DashboardData) => (
    <View style={styles.sections}>
      <StatCards overall={current.summary.overall} />
      <SkillCards skills={current.summary.skills} />
      <TrendBars trend={current.trend} />
      <FocusCards
        summary={current.summary}
        recommendations={current.recommendations}
        onPractice={(skill, questionId) =>
          router.push(`/practice/${skill}/${questionId}`)
        }
      />
      <RecentAttempts
        attempts={current.attempts}
        onViewAll={() => router.push('/history')}
        onSelect={(attempt) => {
          const question = typeof attempt.questionId === 'object' ? attempt.questionId : null;
          if (question?._id) router.push(`/practice/${attempt.skill}/${question._id}`);
          else router.push('/history');
        }}
      />
    </View>
  );

  return (
    <Screen refreshing={refreshing} onRefresh={() => void load(true)}>
      <View style={styles.header}>
        <View style={styles.identity}>
          <Avatar name={user?.name ?? ''} />
          <View style={styles.greeting}>
            <Text style={[textStyles.headlineMd, { color: colors.foreground }]}>
              Welcome back, {user?.name.split(' ')[0] ?? 'there'}
            </Text>
            <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
              Your PTE Academic practice summary.
            </Text>
          </View>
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
            size={20}
            color={colors.mutedForeground}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        {loading ? (
          <LoadingState message="Loading your dashboard..." />
        ) : error && !data ? (
          <ErrorState message={error} onRetry={() => void load()} />
        ) : !data ? (
          <EmptyState title="No dashboard data" />
        ) : data.summary.overall.totalAttempts === 0 ? (
          <EmptyState
            title="No practice yet"
            description="Answer your first question to see your progress here."
            actionLabel="Start practice"
            onAction={() => router.push('/practice')}
          />
        ) : (
          <>
            {error ? <FormError message={error} /> : null}
            {renderSections(data)}
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  identity: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  greeting: {
    flex: 1,
  },
  themeButton: {
    padding: 4,
  },
  body: {
    marginTop: 24,
  },
  sections: {
    gap: 20,
  },
});
