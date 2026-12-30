import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { login } from '../../api/auth.service';
import { getErrorMessage } from '../../api/client';
import { AuthShell } from '../../components/layout/AuthShell';
import { FormError } from '../../components/states/FormError';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Panel } from '../../components/ui/Panel';
import { loginSchema, type LoginFormValues } from '../../features/auth/auth.schema';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [serverError, setServerError] = useState('');
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError('');
    try {
      await login(values);
      router.replace('/dashboard');
    } catch (error: unknown) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <AuthShell>
      <Panel>
        <Text style={[textStyles.titleLg, { color: colors.foreground }]}>Welcome back</Text>
        <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
          Log in to continue your PTE Academic preparation.
        </Text>

        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <Input
                label="Email"
                placeholder="you@example.com"
                autoComplete="email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
                returnKeyType="next"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <Input
                label="Password"
                placeholder="Enter your password"
                autoComplete="current-password"
                autoCapitalize="none"
                textContentType="password"
                returnKeyType="done"
                secure
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.password?.message}
              />
            )}
          />

          {serverError ? <FormError message={serverError} /> : null}

          <Button
            title={isSubmitting ? 'Logging in...' : 'Log in'}
            loading={isSubmitting}
            onPress={() => void handleSubmit(onSubmit)()}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>New here? </Text>
          <Pressable onPress={() => router.replace('/register')} hitSlop={6}>
            <Text style={[textStyles.labelLg, { color: colors.primary }]}>Create an account</Text>
          </Pressable>
        </View>
      </Panel>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 14,
    marginTop: 22,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
});
