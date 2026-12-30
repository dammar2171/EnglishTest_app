import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';

export function initials(name: string): string {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'U'
  );
}

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.avatar,
        size === 'sm' && styles.sm,
        size === 'lg' && styles.lg,
        { backgroundColor: colors.primaryContainer },
      ]}
    >
      <Text style={[styles.text, { color: colors.primaryContainerForeground }]}>
        {initials(name)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    borderRadius: 999,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  sm: {
    height: 30,
    width: 30,
  },
  lg: {
    height: 56,
    width: 56,
  },
  text: {
    ...textStyles.labelLg,
    fontFamily: FONT.semibold,
  },
});
