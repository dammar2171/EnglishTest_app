import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 12 }]}>
        {message}
      </Text>
    </View>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const { colors } = useTheme();
  return (
    <Panel style={styles.panel}>
      <Ionicons name="alert-circle-outline" size={28} color={colors.destructive} />
      <Text style={[textStyles.titleMd, { color: colors.foreground, marginTop: 10 }]}>
        Something went wrong
      </Text>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 6 }]}>
        {message}
      </Text>
      {onRetry ? <Button title="Try again" onPress={onRetry} style={styles.action} /> : null}
    </Panel>
  );
}

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  const { colors } = useTheme();
  return (
    <Panel style={styles.panel}>
      <Ionicons name="file-tray-outline" size={28} color={colors.mutedForeground} />
      <Text style={[textStyles.titleMd, { color: colors.foreground, marginTop: 10 }]}>
        {title}
      </Text>
      {description ? (
        <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 6 }]}>
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button title={actionLabel} onPress={onAction} style={styles.action} />
      ) : null}
    </Panel>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  panel: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  action: {
    marginTop: 16,
  },
});
