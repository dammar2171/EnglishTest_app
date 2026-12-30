import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';
import { FONT, textStyles } from '../../theme/typography';

interface InputProps extends Omit<TextInputProps, 'secureTextEntry'> {
  label: string;
  error?: string;
  secure?: boolean;
}

export function Input({ label, error, secure = false, style, ...rest }: InputProps) {
  const { colors } = useTheme();
  const [visible, setVisible] = useState(false);
  const showToggle = secure;

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.foreground }]}>{label}</Text>
      <View
        style={[
          styles.control,
          {
            backgroundColor: colors.card,
            borderColor: error ? colors.destructive : colors.input,
          },
        ]}
      >
        <TextInput
          placeholderTextColor={colors.mutedForeground}
          secureTextEntry={secure && !visible}
          style={[styles.text, { color: colors.foreground }, style]}
          {...rest}
        />
        {showToggle && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            onPress={() => setVisible((current) => !current)}
            hitSlop={8}
            style={styles.toggle}
          >
            <Ionicons
              name={visible ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color={colors.mutedForeground}
            />
          </Pressable>
        )}
      </View>
      {error ? <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 6,
  },
  label: {
    ...textStyles.labelLg,
  },
  control: {
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 44,
    paddingHorizontal: 12,
  },
  text: {
    flex: 1,
    ...textStyles.bodySm,
    fontFamily: FONT.regular,
    paddingVertical: 10,
  },
  toggle: {
    paddingLeft: 8,
  },
  error: {
    ...textStyles.bodySm,
  },
});
