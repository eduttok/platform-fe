import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Badge, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

type NotificationType = 'stay_request' | 'attendance' | 'homework' | 'grade' | 'general';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  actionRequired?: boolean;
  createdAt: string;
  data?: Record<string, any>;
}

// Dummy data
const initialNotifications: Notification[] = [
  {
    id: '1',
    type: 'stay_request',
    title: '🌙 김민수가 잔류 신청을 했어요',
    body: '21:00까지 · 사유: 수학 보충',
    read: false,
    actionRequired: true,
    createdAt: '10분 전',
    data: { stayId: '1', untilTime: '21:00' },
  },
  {
    id: '2',
    type: 'attendance',
    title: '✅ 김민수가 출석했어요',
    body: '14:30 등원',
    read: false,
    createdAt: '2시간 전',
  },
  {
    id: '3',
    type: 'homework',
    title: '📚 새 숙제가 등록되었어요',
    body: '수학 익힘책 p.42~45 (마감: 오늘)',
    read: true,
    createdAt: '3시간 전',
  },
  {
    id: '4',
    type: 'homework',
    title: '🎉 김민수가 숙제를 완료했어요',
    body: '영어 단어 암기 Day 5',
    read: true,
    createdAt: '어제',
  },
  {
    id: '5',
    type: 'grade',
    title: '📊 새 성적이 등록되었어요',
    body: '1월 월말평가: 85점',
    read: true,
    createdAt: '3일 전',
  },
  {
    id: '6',
    type: 'attendance',
    title: '👋 김민수가 하원했어요',
    body: '18:30 하원',
    read: true,
    createdAt: '어제',
  },
];

function getTypeColor(type: NotificationType): string {
  switch (type) {
    case 'stay_request': return '#f59e0b';
    case 'attendance': return colors.success;
    case 'homework': return colors.mint[400];
    case 'grade': return colors.info;
    default: return colors.gray[400];
  }
}

function getTypeIcon(type: NotificationType): string {
  switch (type) {
    case 'stay_request': return '🌙';
    case 'attendance': return '✅';
    case 'homework': return '📝';
    case 'grade': return '📊';
    default: return '🔔';
  }
}

export default function ParentNotificationsScreen() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleNotificationPress = (notification: Notification) => {
    // Mark as read
    setNotifications(prev =>
      prev.map(n => (n.id === notification.id ? { ...n, read: true } : n))
    );

    // Handle specific notification types
    if (notification.type === 'stay_request' && notification.actionRequired) {
      // Navigate to home to see stay alert
      console.log('Navigate to stay confirmation');
    }
  };

  const handleConfirmStay = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === notificationId
          ? { ...n, actionRequired: false, read: true }
          : n
      )
    );
    // TODO: API call to confirm stay
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <Pressable onPress={() => handleNotificationPress(item)}>
      <Card
        style={[
          styles.notificationCard,
          !item.read && styles.unreadCard,
        ]}
        variant="default"
      >
        <View style={styles.cardContent}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${getTypeColor(item.type)}20` },
            ]}
          >
            <Text style={styles.iconText}>{getTypeIcon(item.type)}</Text>
          </View>

          <View style={styles.textContent}>
            <View style={styles.titleRow}>
              <Text style={[styles.title, !item.read && styles.unreadTitle]}>
                {item.title}
              </Text>
              {!item.read && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.body}>{item.body}</Text>
            <Text style={styles.time}>{item.createdAt}</Text>

            {/* Action Button for Stay Request */}
            {item.type === 'stay_request' && item.actionRequired && (
              <View style={styles.actionRow}>
                <Button
                  size="sm"
                  onPress={() => handleConfirmStay(item.id)}
                  style={styles.confirmButton}
                >
                  ✓ 확인했어요
                </Button>
                <Pressable style={styles.callLink}>
                  <Text style={styles.callLinkText}>📞 전화하기</Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </Card>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>알림</Text>
          {unreadCount > 0 && (
            <Text style={styles.unreadCount}>읽지 않은 알림 {unreadCount}개</Text>
          )}
        </View>
        {unreadCount > 0 && (
          <Pressable onPress={handleMarkAllRead}>
            <Text style={styles.markAllRead}>모두 읽음</Text>
          </Pressable>
        )}
      </View>

      {/* Notification List */}
      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔔</Text>
            <Text style={styles.emptyText}>알림이 없습니다</Text>
          </View>
        }
      />

      {/* Notification Settings Link */}
      <Pressable style={styles.settingsLink}>
        <Text style={styles.settingsLinkText}>⚙️ 알림 설정</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    paddingBottom: spacing[3],
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  headerTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  unreadCount: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[400],
    marginTop: spacing[1],
  },
  markAllRead: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[400],
    fontWeight: typography.fontWeight.medium,
    paddingVertical: spacing[2],
  },
  listContent: {
    padding: spacing[4],
    gap: spacing[3],
  },
  notificationCard: {
    padding: spacing[4],
  },
  unreadCard: {
    backgroundColor: colors.mint[50],
    borderLeftWidth: 3,
    borderLeftColor: colors.mint[400],
  },
  cardContent: {
    flexDirection: 'row',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[3],
  },
  iconText: {
    fontSize: 20,
  },
  textContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[1],
  },
  title: {
    flex: 1,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  unreadTitle: {
    fontWeight: typography.fontWeight.semibold,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.mint[400],
    marginLeft: spacing[2],
  },
  body: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing[1],
  },
  time: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing[3],
    gap: spacing[3],
  },
  confirmButton: {
    paddingHorizontal: spacing[4],
  },
  callLink: {
    padding: spacing[2],
  },
  callLinkText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing[12],
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: spacing[4],
    opacity: 0.5,
  },
  emptyText: {
    fontSize: typography.fontSize.base,
    color: colors.text.tertiary,
  },
  settingsLink: {
    alignItems: 'center',
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
    backgroundColor: colors.background.primary,
  },
  settingsLinkText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
});
