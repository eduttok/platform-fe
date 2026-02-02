import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Avatar, Badge, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface StayRequest {
  id: string;
  studentName: string;
  studentAvatar?: string;
  className: string;
  untilTime: string;
  reason?: string;
  parentConfirmed: boolean;
  createdAt: string;
}

// Dummy data
const stayRequests: StayRequest[] = [
  {
    id: '1',
    studentName: '김민수',
    className: '초등 3반',
    untilTime: '21:00',
    reason: '수학 보충',
    parentConfirmed: true,
    createdAt: '15:30',
  },
  {
    id: '2',
    studentName: '이서연',
    className: '초등 3반',
    untilTime: '20:00',
    parentConfirmed: true,
    createdAt: '15:45',
  },
  {
    id: '3',
    studentName: '박지훈',
    className: '초등 4반',
    untilTime: '22:00',
    reason: '시험 공부',
    parentConfirmed: false,
    createdAt: '16:00',
  },
  {
    id: '4',
    studentName: '최예은',
    className: '중등 1반',
    untilTime: '21:00',
    parentConfirmed: false,
    createdAt: '16:15',
  },
  {
    id: '5',
    studentName: '정하늘',
    className: '초등 3반',
    untilTime: '19:00',
    parentConfirmed: true,
    createdAt: '14:20',
  },
];

export default function StayManagementScreen() {
  const [requests] = useState<StayRequest[]>(stayRequests);

  const confirmedRequests = requests.filter(r => r.parentConfirmed);
  const pendingRequests = requests.filter(r => !r.parentConfirmed);

  const today = new Date();
  const formattedDate = `${today.getMonth() + 1}월 ${today.getDate()}일`;

  const handleNotifyPending = () => {
    Alert.alert(
      '알림 전송',
      `미확인 학부모 ${pendingRequests.length}명에게 잔류 확인 알림을 보내시겠습니까?`,
      [
        { text: '취소', style: 'cancel' },
        { text: '보내기', onPress: () => console.log('Sending notifications') },
      ]
    );
  };

  const renderRequest = ({ item }: { item: StayRequest }) => (
    <Card style={styles.requestCard} variant="default">
      <View style={styles.requestHeader}>
        <Avatar name={item.studentName} size="md" source={item.studentAvatar} />
        <View style={styles.requestInfo}>
          <Text style={styles.studentName}>{item.studentName}</Text>
          <Text style={styles.className}>{item.className}</Text>
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.untilTime}>{item.untilTime}</Text>
          <Text style={styles.timeLabel}>까지</Text>
        </View>
      </View>

      {item.reason && (
        <View style={styles.reasonContainer}>
          <Text style={styles.reasonLabel}>사유:</Text>
          <Text style={styles.reasonText}>{item.reason}</Text>
        </View>
      )}

      <View style={styles.requestFooter}>
        <Text style={styles.createdAt}>신청: {item.createdAt}</Text>
        <Badge
          variant={item.parentConfirmed ? 'success' : 'warning'}
          size="sm"
          dot
        >
          {item.parentConfirmed ? '학부모 확인됨' : '확인 대기중'}
        </Badge>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>잔류 관리</Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      {/* Stats Banner */}
      <View style={styles.statsBanner}>
        <View style={styles.mainStat}>
          <Text style={styles.mainStatValue}>{requests.length}</Text>
          <Text style={styles.mainStatLabel}>오늘 잔류 학생</Text>
        </View>
        <View style={styles.subStats}>
          <View style={styles.subStatItem}>
            <Text style={[styles.subStatValue, { color: colors.success }]}>
              {confirmedRequests.length}
            </Text>
            <Text style={styles.subStatLabel}>확인 완료</Text>
          </View>
          <View style={styles.subStatItem}>
            <Text style={[styles.subStatValue, { color: colors.warning }]}>
              {pendingRequests.length}
            </Text>
            <Text style={styles.subStatLabel}>대기중</Text>
          </View>
        </View>
      </View>

      {/* Pending Alert */}
      {pendingRequests.length > 0 && (
        <Pressable style={styles.alertBanner} onPress={handleNotifyPending}>
          <Text style={styles.alertText}>
            ⚠️ {pendingRequests.length}명의 학부모 확인이 필요합니다
          </Text>
          <Text style={styles.alertAction}>일괄 알림 →</Text>
        </Pressable>
      )}

      {/* Time Groups */}
      <FlatList
        data={requests}
        renderItem={renderRequest}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.listHeader}>잔류 신청 목록</Text>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🌙</Text>
            <Text style={styles.emptyText}>오늘 잔류 신청이 없습니다</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    paddingBottom: spacing[2],
    backgroundColor: colors.background.primary,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  date: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  statsBanner: {
    flexDirection: 'row',
    backgroundColor: colors.mint[400],
    margin: spacing[4],
    marginBottom: 0,
    padding: spacing[4],
    borderRadius: borderRadius.xl,
  },
  mainStat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.2)',
  },
  mainStatValue: {
    fontSize: 48,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  mainStatLabel: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing[1],
  },
  subStats: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: spacing[4],
    gap: spacing[2],
  },
  subStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  subStatValue: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  subStatLabel: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.9)',
  },
  alertBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    marginHorizontal: spacing[4],
    marginTop: spacing[3],
    padding: spacing[3],
    borderRadius: borderRadius.md,
  },
  alertText: {
    fontSize: typography.fontSize.sm,
    color: '#92400e',
    fontWeight: typography.fontWeight.medium,
  },
  alertAction: {
    fontSize: typography.fontSize.sm,
    color: '#92400e',
    fontWeight: typography.fontWeight.semibold,
  },
  listContent: {
    padding: spacing[4],
  },
  listHeader: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  requestCard: {
    padding: spacing[4],
    marginBottom: spacing[3],
  },
  requestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  requestInfo: {
    flex: 1,
    marginLeft: spacing[3],
  },
  studentName: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  className: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  timeContainer: {
    alignItems: 'center',
    backgroundColor: colors.mint[50],
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[3],
    borderRadius: borderRadius.md,
  },
  untilTime: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.mint[500],
  },
  timeLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.mint[400],
  },
  reasonContainer: {
    flexDirection: 'row',
    backgroundColor: colors.gray[50],
    padding: spacing[2],
    borderRadius: borderRadius.sm,
    marginBottom: spacing[3],
  },
  reasonLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginRight: spacing[2],
  },
  reasonText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  requestFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  createdAt: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing[12],
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: spacing[4],
  },
  emptyText: {
    fontSize: typography.fontSize.base,
    color: colors.text.tertiary,
  },
});
