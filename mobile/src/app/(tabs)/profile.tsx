import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { logout } from '../../api/auth.service';
import { getErrorMessage } from '../../api/client';
import { getProfile, updateProfile } from '../../api/user.service';
import { Screen } from '../../components/layout/Screen';
import { FormError } from '../../components/states/FormError';
import { ErrorState, LoadingState } from '../../components/states/StateViews';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Panel } from '../../components/ui/Panel';
import { formatDate } from '../../lib/format';
import { useAuthStore } from '../../store/auth.store';
import { useTheme } from '../../theme/ThemeProvider';
import { textStyles } from '../../theme/typography';

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(60, 'Name is too long'),
  email: z.string().trim().email('Enter a valid email'),
});

type FormValues = z.infer<typeof schema>;

export default function ProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const [loading, setLoading] = useState(!user);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState('');
  const [saved, setSaved] = useState('');

  const { control, handleSubmit, reset, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name ?? '', email: user?.email ?? '' },
  });

  useEffect(() => {
    let mounted = true;
    const run = async () => {
      if (user) {
        reset({ name: user.name, email: user.email });
        return;
      }
      setLoading(true);
      setLoadError('');
      try {
        const profile = await getProfile();
        if (mounted) reset({ name: profile.name, email: profile.email });
      } catch (err: unknown) {
        if (mounted) setLoadError(getErrorMessage(err));
      } finally {
        if (mounted) setLoading(false);
      }
    };
    void run();
    return () => { mounted = false; };
  }, [user, reset]);

  const onSubmit = async (values: FormValues) => {
    setSaving(true);
    setServerError('');
    setSaved('');
    try {
      const updated = await updateProfile(values);
      reset({ name: updated.name, email: updated.email });
      setSaved('Profile updated.');
    } catch (err: unknown) {
      setServerError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const onLogout = async () => {
    await logout();
    router.replace('/login');
  };

  if (loading) return <Screen><LoadingState message="Loading profile..." /></Screen>;
  if (loadError && !user) return <Screen><ErrorState message={loadError} onRetry={() => { setLoading(true); void getProfile().then((p) => { reset({ name: p.name, email: p.email }); setLoadError(''); }).catch((e: unknown) => setLoadError(getErrorMessage(e))).finally(() => setLoading(false)); }} /></Screen>;

  return (
    <Screen>
      <Text style={[textStyles.headlineMd, { color: colors.foreground }]}>Profile</Text>
      <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 4 }]}>
        Manage your account details.
      </Text>

      <Panel style={{ marginTop: 20, gap: 14 }}>
        <View style={styles.identity}>
          <Avatar name={user?.name ?? ''} size="lg" />
          <View style={{ flex: 1 }}>
            <Text style={[textStyles.titleMd, { color: colors.foreground }]}>{user?.name ?? '—'}</Text>
            <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>{user?.email ?? '—'}</Text>
            {user?.createdAt ? (
              <Text style={[textStyles.bodySm, { color: colors.mutedForeground, marginTop: 2 }]}>
                Joined {formatDate(user.createdAt)}
              </Text>
            ) : null}
          </View>
        </View>
      </Panel>

      <Panel style={{ marginTop: 16, gap: 14 }}>
        <Text style={[textStyles.titleMd, { color: colors.foreground }]}>Edit profile</Text>

        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <Input label="Name" placeholder="Your full name" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={errors.name?.message} />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <Input
              label="Email"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errors.email?.message}
            />
          )}
        />

        {serverError ? <FormError message={serverError} /> : null}
        {saved ? <Text style={[textStyles.bodySm, { color: colors.success }]}>{saved}</Text> : null}

        <Button
          title={saving ? 'Saving...' : 'Save changes'}
          onPress={() => void handleSubmit(onSubmit)()}
          loading={saving}
          disabled={!isDirty || saving}
        />
      </Panel>

      <Panel style={{ marginTop: 16, gap: 10 }}>
        <Text style={[textStyles.titleMd, { color: colors.foreground }]}>Session</Text>
        <Text style={[textStyles.bodySm, { color: colors.mutedForeground }]}>
          Log out of PrepPath on this device.
        </Text>
        <Button title="Log out" variant="outline" onPress={() => void onLogout()} style={{ alignSelf: 'flex-start' }} />
      </Panel>
    </Screen>
  );
}

const styles = StyleSheet.create({
  identity: { flexDirection: 'row', gap: 12, alignItems: 'center' },
});
