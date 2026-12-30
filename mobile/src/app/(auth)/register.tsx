import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { register as registerUser } from '../../api/auth.service';
import { getErrorMessage } from '../../api/client';
import { AuthShell } from '../../components/layout/AuthShell';
import { FormError } from '../../components/states/FormError';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Panel } from '../../components/ui/Panel';
import { registerSchema, type RegisterFormValues } from '../../features/auth/auth.schema';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';

export default function RegisterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [serverError, setServerError] = useState('');
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError('');
    try {
      await registerUser(values);
      router.replace('/dashboard');
    } catch (error: unknown) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <AuthShell>
      <Panel>
        <Text style={[textStyles.titleLg, { color: colors.foreground }]}>Create an account</Text>
        <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
          Start your PTE Academic practice in minutes.
        </Text>

        <View style={styles.form}>
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <Input
                label="Name"
                placeholder="Your full name"
                autoComplete="name"
                autoCapitalize="words"
                textContentType="name"
                returnKeyType="next"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.name?.message}
              />
            )}
          />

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
                placeholder="At least 8 characters"
                autoComplete="new-password"
                autoCapitalize="none"
                textContentType="newPassword"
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
            title={isSubmitting ? 'Creating account...' : 'Create account'}
            loading={isSubmitting}
            onPress={() => void handleSubmit(onSubmit)()}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>
            Already have an account?{' '}
          </Text>
          <Pressable onPress={() => router.replace('/login')} hitSlop={6}>
            <Text style={[textStyles.labelLg, { color: colors.primary }]}>Log in</Text>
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
