import { StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import { radius } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';

interface PanelProps extends ViewProps {
  style?: StyleProp<ViewStyle>;
}

export function Panel({ style, children, ...rest }: PanelProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.panel,
        { backgroundColor: colors.card, borderColor: colors.border },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: 16,
  },
});
