import { StyleSheet, Text, type StyleProp, type TextStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';
import { radius } from '../../theme/colors';

export type BadgeVariant = 'primary' | 'secondary' | 'neutral' | 'destructive' | 'success';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: StyleProp<TextStyle>;
}

export function Badge({ label, variant = 'neutral', style }: BadgeProps) {
  const { colors } = useTheme();

  const palette = {
    primary: [colors.primaryContainer, colors.primaryContainerForeground],
    secondary: [colors.secondaryContainer, colors.secondaryContainerForeground],
    neutral: [colors.surfaceLow, colors.mutedForeground],
    destructive: [colors.destructiveContainer, colors.destructiveContainerForeground],
    success: [colors.secondaryContainer, colors.secondaryContainerForeground],
  } as const;

  const [background, foreground] = palette[variant];

  return (
    <Text
      style={[
        styles.badge,
        { backgroundColor: background, color: foreground },
        style,
      ]}
    >
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.sm,
    ...textStyles.labelSm,
    fontFamily: FONT.medium,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
