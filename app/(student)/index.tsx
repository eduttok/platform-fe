import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Card, Badge, Button, Avatar } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

interface HomeworkItem {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
}

// Dummy data
const todayHomework: HomeworkItem[] = [
  { id: '1', title: '수학 익힘책 p.42~45', subject: '수학', dueDate: '오늘', completed: false },
  { id: '2', title: '영어 단어 암기 Day 5', subject: '영어', dueDate: '오늘', completed: true },
  { id: '3', title: '과학 실험 보고서', subject: '과학', dueDate: '내일', completed: false },
];

const stayStatus = {
  hasRequest: false,
  untilTime: null as string | null,
  parentConfirmed: false,
};

export default function StudentHomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();

  const today = new Date();
  const hours = today.getHours();
  const greeting = hours < 12 ? '좋은 아침이에요' : hours < 18 ? '안녕하세요' : '좋은 저녁이에요';

  const completedCount = todayHomework.filter(h => h.completed).length;
  const totalCount = todayHomework.length;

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
            <Text style={styles.greeting}>{greeting}, {user?.name || '학생'}! 👋</Text>
            <Text style={styles.subGreeting}>오늘도 열심히 공부해봐요</Text>
          </View>
          <Avatar name={user?.name || '학생'} size="md" source={user?.avatar_url} />
        </View>

        {/* Today's Summary Card */}
        <Card style={styles.summaryCard} variant="elevated">
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryEmoji}>📚</Text>
            <Text style={styles.summaryTitle}>오늘의 할 일</Text>
          </View>
          <View style={styles.summaryStats}>
            <View style={styles.summaryStatItem}>
              <Text style={styles.summaryStatValue}>{totalCount - completedCount}</Text>
              <Text style={styles.summaryStatLabel}>남은 숙제</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryStatItem}>
              <Text style={[styles.summaryStatValue, { color: colors.success }]}>{completedCount}</Text>
              <Text style={styles.summaryStatLabel}>완료</Text>
            </View>
          </View>
        </Card>

        {/* Today's Homework */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📝 오늘의 숙제</Text>
            <Pressable onPress={() => router.push('/(student)/homework')}>
              <Text style={styles.seeAllText}>전체보기</Text>
            </Pressable>
          </View>

          {todayHomework.map((homework) => (
            <Pressable
              key={homework.id}
              style={styles.homeworkItem}
              onPress={() => {}}
            >
              <View style={[
                styles.checkbox,
                homework.completed && styles.checkboxChecked,
              ]}>
                {homework.completed && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <View style={styles.homeworkInfo}>
                <Text style={[
                  styles.homeworkTitle,
                  homework.completed && styles.homeworkTitleCompleted,
                ]}>
                  {homework.title}
                </Text>
                <View style={styles.homeworkMeta}>
                  <Badge variant="mint" size="sm">{homework.subject}</Badge>
                  <Text style={styles.homeworkDue}>{homework.dueDate}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Stay Request Card */}
        <Card style={styles.stayCard} variant="elevated">
          <View style={styles.stayHeader}>
            <Text style={styles.stayEmoji}>🌙</Text>
            <View style={styles.stayInfo}>
              <Text style={styles.stayTitle}>잔류 신청</Text>
              <Text style={styles.stayDescription}>
                {stayStatus.hasRequest
                  ? `${stayStatus.untilTime}까지 신청됨`
                  : '오늘 잔류 신청을 해보세요'}
              </Text>
            </View>
          </View>
          <Button
            variant={stayStatus.hasRequest ? 'outline' : 'primary'}
            size="md"
            onPress={() => router.push('/(student)/stay')}
          >
            {stayStatus.hasRequest ? '신청 현황 보기' : '잔류 신청하기'}
          </Button>
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Pressable
            style={styles.quickActionButton}
            onPress={() => router.push('/(student)/questions')}
          >
            <Text style={styles.quickActionEmoji}>❓</Text>
            <Text style={styles.quickActionText}>질문하기</Text>
          </Pressable>
          <Pressable
            style={styles.quickActionButton}
            onPress={() => router.push('/(student)/grades')}
          >
            <Text style={styles.quickActionEmoji}>📊</Text>
            <Text style={styles.quickActionText}>성적 확인</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[6],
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
  summaryCard: {
    padding: spacing[4],
    marginBottom: spacing[6],
    backgroundColor: colors.mint[400],
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  summaryEmoji: {
    fontSize: 24,
    marginRight: spacing[2],
  },
  summaryTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  summaryStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryStatValue: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  summaryStatLabel: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing[1],
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  section: {
    marginBottom: spacing[6],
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
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    marginBottom: spacing[2],
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.gray[300],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[3],
  },
  checkboxChecked: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  checkmark: {
    color: colors.white,
    fontSize: 14,
    fontWeight: typography.fontWeight.bold,
  },
  homeworkInfo: {
    flex: 1,
  },
  homeworkTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  homeworkTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.text.tertiary,
  },
  homeworkMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  homeworkDue: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  stayCard: {
    padding: spacing[4],
    marginBottom: spacing[6],
  },
  stayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  stayEmoji: {
    fontSize: 40,
    marginRight: spacing[3],
  },
  stayInfo: {
    flex: 1,
  },
  stayTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  stayDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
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
