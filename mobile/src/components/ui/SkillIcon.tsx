import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { Ionicons, type Ionicons as IoniconsComponent } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeProvider';
import type { Skill } from '../../types/models';

const ICON_NAMES: Record<Skill, ComponentProps<typeof IoniconsComponent>['name']> = {
  reading: 'book-outline',
  listening: 'headset-outline',
  writing: 'create-outline',
  speaking: 'mic-outline',
};

interface SkillIconProps {
  skill: Skill;
  size?: number;
  color?: string;
  boxed?: boolean;
}

export function SkillIcon({ skill, size = 18, color, boxed = false }: SkillIconProps) {
  const { colors } = useTheme();
  const iconColor = color ?? colors.primaryContainerForeground;

  if (!boxed) return <Ionicons name={ICON_NAMES[skill]} size={size} color={iconColor} />;

  return (
    <View
      style={{
        alignItems: 'center',
        backgroundColor: colors.primaryContainer,
        borderRadius: 8,
        height: 36,
        justifyContent: 'center',
        width: 36,
      }}
    >
      <Ionicons name={ICON_NAMES[skill]} size={size} color={iconColor} />
    </View>
  );
}
