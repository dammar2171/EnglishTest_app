import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { radius } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';
import { formatShortDate } from '../../lib/format';
import type { TrendPoint } from '../../types/models';
import { Panel } from '../ui/Panel';

export function TrendBars({ trend }: { trend: TrendPoint[] }) {
  const { colors } = useTheme();
  const points = trend.slice(-14);

  return (
    <Panel>
      <Text style={[textStyles.titleLg, { color: colors.foreground }]}>Performance trend</Text>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
        Your latest daily practice scores.
      </Text>

      {points.length === 0 ? (
        <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 16 }]}>
          No trend data yet.
        </Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
          <View style={styles.chart}>
            {points.map((point) => {
              const height = point.performance === null ? 8 : Math.max(8, point.performance);
              return (
                <View key={point.date} style={styles.column}>
                  <Text style={[styles.value, { color: colors.mutedForeground }]}>
                    {point.performance === null ? '—' : `${point.performance}%`}
                  </Text>
                  <View style={[styles.track, { backgroundColor: colors.surfaceHigh }]}>
                    <View
                      style={[
                        styles.bar,
                        {
                          backgroundColor: point.performance === null ? colors.outline : colors.primary,
                          height: `${height}%`,
                        },
                      ]}
                    />
                  </View>
                  <Text style={[styles.date, { color: colors.mutedForeground }]}>
                    {formatShortDate(point.date)}
                  </Text>
                </View>
              );
            })}
          </View>
        </ScrollView>
      )}
    </Panel>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginTop: 16,
  },
  chart: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 4,
  },
  column: {
    alignItems: 'center',
    width: 52,
  },
  value: {
    ...textStyles.labelSm,
    fontFamily: FONT.mono,
    marginBottom: 6,
  },
  track: {
    borderRadius: radius.sm,
    height: 100,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    width: 26,
  },
  bar: {
    borderRadius: radius.sm,
    width: '100%',
  },
  date: {
    fontFamily: FONT.regular,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 6,
  },
});
