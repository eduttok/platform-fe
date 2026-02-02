import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Avatar, Card } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

interface SettingItem {
  id: string;
  icon: string;
  label: string;
  value?: string;
  onPress: () => void;
  danger?: boolean;
}

export default function SettingsScreen() {
  const router = useRouter();
  const { user, signOut } = useAuthStore();

  const handleSignOut = () => {
    Alert.alert(
      '로그아웃',
      '정말 로그아웃 하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '로그아웃',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const accountSettings: SettingItem[] = [
    {
      id: 'profile',
      icon: '👤',
      label: '프로필 수정',
      onPress: () => Alert.alert('알림', '프로필 수정 기능은 준비 중입니다.'),
    },
    {
      id: 'password',
      icon: '🔒',
      label: '비밀번호 변경',
      onPress: () => Alert.alert('알림', '비밀번호 변경 기능은 준비 중입니다.'),
    },
  ];

  const academySettings: SettingItem[] = [
    {
      id: 'academy-info',
      icon: '🏫',
      label: '학원 정보',
      onPress: () => Alert.alert('알림', '학원 정보 화면은 준비 중입니다.'),
    },
    {
      id: 'invite-code',
      icon: '📨',
      label: '초대 코드 관리',
      onPress: () => Alert.alert('알림', '초대 코드 관리 기능은 준비 중입니다.'),
    },
    {
      id: 'class-manage',
      icon: '📚',
      label: '반 관리',
      onPress: () => Alert.alert('알림', '반 관리 기능은 준비 중입니다.'),
    },
    {
      id: 'student-manage',
      icon: '👨‍🎓',
      label: '학생 관리',
      onPress: () => Alert.alert('알림', '학생 관리 기능은 준비 중입니다.'),
    },
  ];

  const appSettings: SettingItem[] = [
    {
      id: 'notifications',
      icon: '🔔',
      label: '알림 설정',
      onPress: () => Alert.alert('알림', '알림 설정 기능은 준비 중입니다.'),
    },
    {
      id: 'terms',
      icon: '📄',
      label: '이용약관',
      onPress: () => Alert.alert('알림', '이용약관 화면은 준비 중입니다.'),
    },
    {
      id: 'privacy',
      icon: '🔐',
      label: '개인정보처리방침',
      onPress: () => Alert.alert('알림', '개인정보처리방침 화면은 준비 중입니다.'),
    },
    {
      id: 'version',
      icon: 'ℹ️',
      label: '버전 정보',
      value: '1.0.0',
      onPress: () => {},
    },
  ];

  const renderSettingItem = (item: SettingItem) => (
    <Pressable
      key={item.id}
      style={styles.settingItem}
      onPress={item.onPress}
      disabled={!item.onPress}
    >
      <Text style={styles.settingIcon}>{item.icon}</Text>
      <Text style={[styles.settingLabel, item.danger && styles.dangerText]}>
        {item.label}
      </Text>
      {item.value ? (
        <Text style={styles.settingValue}>{item.value}</Text>
      ) : (
        <Text style={styles.chevron}>›</Text>
      )}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>설정</Text>

        {/* Profile Card */}
        <Card style={styles.profileCard} variant="elevated">
          <Avatar
            name={user?.name || '선생님'}
            size="lg"
            source={user?.avatar_url}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || '선생님'}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>👨‍🏫 선생님</Text>
            </View>
          </View>
        </Card>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>계정</Text>
          <Card style={styles.settingGroup}>
            {accountSettings.map(renderSettingItem)}
          </Card>
        </View>

        {/* Academy Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>학원 관리</Text>
          <Card style={styles.settingGroup}>
            {academySettings.map(renderSettingItem)}
          </Card>
        </View>

        {/* App Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>앱 설정</Text>
          <Card style={styles.settingGroup}>
            {appSettings.map(renderSettingItem)}
          </Card>
        </View>

        {/* Sign Out */}
        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>로그아웃</Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footerText}>
          에듀똑 © 2024
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing[4],
    paddingBottom: spacing[8],
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[4],
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
    marginBottom: spacing[6],
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing[4],
  },
  profileName: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  profileEmail: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  roleBadge: {
    backgroundColor: colors.mint[100],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[2],
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: spacing[2],
  },
  roleText: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[500],
    fontWeight: typography.fontWeight.medium,
  },
  section: {
    marginBottom: spacing[6],
  },
  sectionTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.tertiary,
    marginBottom: spacing[2],
    marginLeft: spacing[1],
  },
  settingGroup: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  settingIcon: {
    fontSize: 20,
    marginRight: spacing[3],
  },
  settingLabel: {
    flex: 1,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  settingValue: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  chevron: {
    fontSize: typography.fontSize.xl,
    color: colors.gray[300],
  },
  dangerText: {
    color: colors.error,
  },
  signOutButton: {
    alignItems: 'center',
    paddingVertical: spacing[4],
    marginBottom: spacing[4],
  },
  signOutText: {
    fontSize: typography.fontSize.base,
    color: colors.error,
    fontWeight: typography.fontWeight.medium,
  },
  footerText: {
    textAlign: 'center',
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
});
