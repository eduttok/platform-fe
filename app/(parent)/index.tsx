import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Card, Badge, Avatar, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius, shadows } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

interface Child {
  id: string;
  name: string;
  className: string;
  avatarUrl?: string;
}

interface StayAlert {
  id: string;
  childName: string;
  untilTime: string;
  reason?: string;
  confirmed: boolean;
  createdAt: string;
}

// Dummy data
const children: Child[] = [
  { id: '1', name: '김민수', className: '초등 3반' },
  { id: '2', name: '김서연', className: '초등 1반' },
];

const stayAlerts: StayAlert[] = [
  {
    id: '1',
    childName: '김민수',
    untilTime: '21:00',
    reason: '수학 보충',
    confirmed: false,
    createdAt: '15:30',
  },
];

const childStatus = {
  attendance: 'present' as const,
  checkInTime: '14:30',
  homeworkPending: 2,
  homeworkCompleted: 3,
};

const recentHomework = [
  { id: '1', title: '수학 익힘책 p.42~45', completed: false, dueDate: '오늘' },
  { id: '2', title: '영어 단어 암기', completed: true, dueDate: '오늘' },
];

export default function ParentHomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [selectedChild, setSelectedChild] = useState<Child>(children[0]);

  const pendingStayAlerts = stayAlerts.filter(a => !a.confirmed);

  const handleConfirmStay = (alertId: string) => {
    // TODO: API call to confirm stay
    console.log('Confirming stay:', alertId);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>안녕하세요, {user?.name || '학부모'}님 👋</Text>
            <Text style={styles.subGreeting}>자녀의 학원 생활을 확인하세요</Text>
          </View>
        </View>

        {/* Child Selector (if multiple children) */}
        {children.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.childSelector}
            contentContainerStyle={styles.childSelectorContent}
          >
            {children.map((child) => (
              <Pressable
                key={child.id}
                style={[
                  styles.childChip,
                  selectedChild.id === child.id && styles.childChipActive,
                ]}
                onPress={() => setSelectedChild(child)}
              >
                <Avatar name={child.name} size="xs" source={child.avatarUrl} />
                <Text style={[
                  styles.childChipText,
                  selectedChild.id === child.id && styles.childChipTextActive,
                ]}>
                  {child.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* Stay Alert Card - Priority! */}
        {pendingStayAlerts.length > 0 && (
          <Card style={styles.stayAlertCard} variant="elevated">
            <View style={styles.alertHeader}>
              <Text style={styles.alertEmoji}>🌙</Text>
              <View style={styles.alertBadge}>
                <Text style={styles.alertBadgeText}>확인 필요</Text>
              </View>
            </View>

            {pendingStayAlerts.map((alert) => (
              <View key={alert.id} style={styles.alertContent}>
                <Text style={styles.alertTitle}>
                  {alert.childName}이(가) 학원에 남아있고 싶대요!
                </Text>
                <View style={styles.alertDetails}>
                  <Text style={styles.alertTime}>🕐 {alert.untilTime}까지</Text>
                  {alert.reason && (
                    <Text style={styles.alertReason}>💬 {alert.reason}</Text>
                  )}
                </View>
                <View style={styles.alertActions}>
                  <Button
                    variant="primary"
                    size="md"
                    style={styles.confirmButton}
                    onPress={() => handleConfirmStay(alert.id)}
                  >
                    ✓ 확인했어요
                  </Button>
                  <Pressable style={styles.callButton}>
                    <Text style={styles.callButtonText}>📞 전화하기</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </Card>
        )}

        {/* Child Status Card */}
        <Card style={styles.statusCard} variant="elevated">
          <View style={styles.statusHeader}>
            <Avatar name={selectedChild.name} size="lg" source={selectedChild.avatarUrl} />
            <View style={styles.statusInfo}>
              <Text style={styles.childName}>{selectedChild.name}</Text>
              <Text style={styles.className}>{selectedChild.className}</Text>
            </View>
            <Badge
              variant={childStatus.attendance === 'present' ? 'success' : 'error'}
              size="md"
              dot
            >
              {childStatus.attendance === 'present' ? '출석' : '결석'}
            </Badge>
          </View>

          {childStatus.checkInTime && (
            <View style={styles.checkInInfo}>
              <Text style={styles.checkInText}>
                ✅ 오늘 {childStatus.checkInTime}에 등원했어요
              </Text>
            </View>
          )}
        </Card>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard} variant="default">
            <Text style={styles.statValue}>{childStatus.homeworkPending}</Text>
            <Text style={styles.statLabel}>남은 숙제</Text>
          </Card>
          <Card style={styles.statCard} variant="default">
            <Text style={[styles.statValue, { color: colors.success }]}>
              {childStatus.homeworkCompleted}
            </Text>
            <Text style={styles.statLabel}>완료한 숙제</Text>
          </Card>
        </View>

        {/* Recent Homework */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📝 최근 숙제</Text>
            <Pressable onPress={() => router.push('/(parent)/homework')}>
              <Text style={styles.seeAllText}>전체보기</Text>
            </Pressable>
          </View>

          {recentHomework.map((homework) => (
            <View key={homework.id} style={styles.homeworkItem}>
              <View style={[
                styles.homeworkStatus,
                homework.completed ? styles.homeworkCompleted : styles.homeworkPending,
              ]}>
                <Text style={styles.homeworkStatusText}>
                  {homework.completed ? '✓' : ''}
                </Text>
              </View>
              <View style={styles.homeworkInfo}>
                <Text style={[
                  styles.homeworkTitle,
                  homework.completed && styles.homeworkTitleCompleted,
                ]}>
                  {homework.title}
                </Text>
                <Text style={styles.homeworkDue}>{homework.dueDate} 마감</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Pressable
            style={styles.quickActionButton}
            onPress={() => router.push('/(parent)/attendance')}
          >
            <Text style={styles.quickActionEmoji}>📅</Text>
            <Text style={styles.quickActionText}>출결 달력</Text>
          </Pressable>
          <Pressable
            style={styles.quickActionButton}
            onPress={() => router.push('/(parent)/notifications')}
          >
            <Text style={styles.quickActionEmoji}>🔔</Text>
            <Text style={styles.quickActionText}>알림 내역</Text>
          </Pressable>
        </View>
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
  header: {
    marginBottom: spacing[4],
  },
  greeting: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  subGreeting: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  childSelector: {
    marginBottom: spacing[4],
    marginHorizontal: -spacing[4],
  },
  childSelectorContent: {
    paddingHorizontal: spacing[4],
    gap: spacing[2],
  },
  childChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[3],
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
    marginRight: spacing[2],
    gap: spacing[2],
  },
  childChipActive: {
    backgroundColor: colors.mint[100],
    borderWidth: 1,
    borderColor: colors.mint[400],
  },
  childChipText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    fontWeight: typography.fontWeight.medium,
  },
  childChipTextActive: {
    color: colors.mint[500],
  },
  stayAlertCard: {
    backgroundColor: '#fef3c7',
    padding: spacing[4],
    marginBottom: spacing[4],
    borderWidth: 2,
    borderColor: '#f59e0b',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  alertEmoji: {
    fontSize: 32,
    marginRight: spacing[2],
  },
  alertBadge: {
    backgroundColor: '#f59e0b',
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[2],
    borderRadius: borderRadius.sm,
  },
  alertBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  alertContent: {},
  alertTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: '#92400e',
    marginBottom: spacing[2],
  },
  alertDetails: {
    marginBottom: spacing[3],
  },
  alertTime: {
    fontSize: typography.fontSize.base,
    color: '#92400e',
    marginBottom: spacing[1],
  },
  alertReason: {
    fontSize: typography.fontSize.base,
    color: '#92400e',
  },
  alertActions: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  confirmButton: {
    flex: 1,
  },
  callButton: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#f59e0b',
  },
  callButtonText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: '#92400e',
  },
  statusCard: {
    padding: spacing[4],
    marginBottom: spacing[4],
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusInfo: {
    flex: 1,
    marginLeft: spacing[3],
  },
  childName: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  className: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  checkInInfo: {
    marginTop: spacing[3],
    paddingTop: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  checkInText: {
    fontSize: typography.fontSize.sm,
    color: colors.success,
    fontWeight: typography.fontWeight.medium,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing[3],
    marginBottom: spacing[4],
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing[4],
  },
  statValue: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  section: {
    marginBottom: spacing[4],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  seeAllText: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[400],
    fontWeight: typography.fontWeight.medium,
  },
  homeworkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    padding: spacing[3],
    borderRadius: borderRadius.md,
    marginBottom: spacing[2],
  },
  homeworkStatus: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[3],
  },
  homeworkCompleted: {
    backgroundColor: colors.success,
  },
  homeworkPending: {
    backgroundColor: colors.gray[200],
  },
  homeworkStatusText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: typography.fontWeight.bold,
  },
  homeworkInfo: {
    flex: 1,
  },
  homeworkTitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  homeworkTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.text.tertiary,
  },
  homeworkDue: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: colors.background.primary,
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  quickActionEmoji: {
    fontSize: 28,
    marginBottom: spacing[2],
  },
  quickActionText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  },
});
