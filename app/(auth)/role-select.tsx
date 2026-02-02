import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button, Card } from '@/components/ui';
import { colors, typography, spacing, shadows } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

type Role = 'teacher' | 'student' | 'parent';

interface RoleOption {
  id: Role;
  emoji: string;
  title: string;
  description: string;
}

const roles: RoleOption[] = [
  {
    id: 'teacher',
    emoji: '👨‍🏫',
    title: '선생님',
    description: '학생 출결, 숙제, 성적을 관리해요',
  },
  {
    id: 'student',
    emoji: '📖',
    title: '학생',
    description: '숙제를 확인하고 잔류 신청을 해요',
  },
  {
    id: 'parent',
    emoji: '👨‍👩‍👧',
    title: '학부모',
    description: '자녀의 학원 생활을 확인해요',
  },
];

export default function RoleSelectScreen() {
  const router = useRouter();
  const { updateRole, isLoading } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    if (!selectedRole) return;

    setError(null);
    const { error: updateError } = await updateRole(selectedRole);

    if (updateError) {
      setError(updateError);
      return;
    }

    // Navigate to academy connection
    router.replace('/(auth)/connect-academy');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>어떤 역할이신가요?</Text>
          <Text style={styles.subtitle}>
            역할에 맞는 기능을 제공해드려요
          </Text>
        </View>

        {/* Role Cards */}
        <View style={styles.rolesContainer}>
          {roles.map((role) => (
            <Pressable
              key={role.id}
              onPress={() => setSelectedRole(role.id)}
              style={({ pressed }) => [
                styles.roleCard,
                selectedRole === role.id && styles.roleCardSelected,
                pressed && styles.roleCardPressed,
              ]}
              accessibilityRole="radio"
              accessibilityState={{ checked: selectedRole === role.id }}
              accessibilityLabel={`${role.title} 선택`}
            >
              <Text style={styles.roleEmoji}>{role.emoji}</Text>
              <View style={styles.roleInfo}>
                <Text style={[
                  styles.roleTitle,
                  selectedRole === role.id && styles.roleTitleSelected,
                ]}>
                  {role.title}
                </Text>
                <Text style={styles.roleDescription}>{role.description}</Text>
              </View>
              <View style={[
                styles.radioOuter,
                selectedRole === role.id && styles.radioOuterSelected,
              ]}>
                {selectedRole === role.id && <View style={styles.radioInner} />}
              </View>
            </Pressable>
          ))}
        </View>

        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Continue Button */}
        <View style={styles.footer}>
          <Button
            fullWidth
            onPress={handleContinue}
            disabled={!selectedRole || isLoading}
            loading={isLoading}
          >
            계속하기
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[8],
  },
  header: {
    marginBottom: spacing[8],
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  rolesContainer: {
    flex: 1,
    gap: spacing[4],
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
    borderRadius: 16,
    backgroundColor: colors.background.primary,
    borderWidth: 2,
    borderColor: colors.gray[200],
    ...shadows.sm,
  },
  roleCardSelected: {
    borderColor: colors.mint[300],
    backgroundColor: colors.mint[50],
  },
  roleCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  roleEmoji: {
    fontSize: 40,
    marginRight: spacing[4],
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  roleTitleSelected: {
    color: colors.mint[500],
  },
  roleDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.gray[300],
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: colors.mint[400],
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.mint[400],
  },
  errorBanner: {
    backgroundColor: '#fee2e2',
    padding: spacing[3],
    borderRadius: 8,
    marginBottom: spacing[4],
  },
  errorText: {
    color: colors.error,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
  },
  footer: {
    paddingTop: spacing[6],
  },
});
