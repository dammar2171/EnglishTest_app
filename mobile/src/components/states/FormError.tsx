import { StyleSheet, Text, View } from 'react-native';
import { radius } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';

export function FormError({ message }: { message: string }) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.banner,
        { backgroundColor: colors.destructiveContainer, borderColor: colors.destructive },
      ]}
    >
      <Text style={[textStyles.bodySm, { color: colors.destructiveContainerForeground }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
