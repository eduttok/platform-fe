import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Badge } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface Homework {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
  completedAt?: string;
}

// Dummy data
const homeworkList: Homework[] = [
  { id: '1', title: '수학 익힘책 p.42~45', subject: '수학', dueDate: '오늘', completed: false },
  { id: '2', title: '영어 단어 암기 Day 5', subject: '영어', dueDate: '오늘', completed: true, completedAt: '14:30' },
  { id: '3', title: '과학 실험 보고서', subject: '과학', dueDate: '내일', completed: false },
  { id: '4', title: '국어 독서록', subject: '국어', dueDate: '모레', completed: false },
  { id: '5', title: '사회 신문 스크랩', subject: '사회', dueDate: '어제', completed: true, completedAt: '어제 18:00' },
];

export default function ParentHomeworkScreen() {
  const completedCount = homeworkList.filter(h => h.completed).length;
  const totalCount = homeworkList.length;
  const completionRate = Math.round((completedCount / totalCount) * 100);

  const pendingHomework = homeworkList.filter(h => !h.completed);
  const completedHomework = homeworkList.filter(h => h.completed);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>숙제 현황</Text>
          <Text style={styles.subtitle}>김민수의 이번 주 숙제</Text>
        </View>

        {/* Progress Card */}
        <Card style={styles.progressCard} variant="elevated">
          <View style={styles.progressHeader}>
            <View style={styles.progressCircle}>
              <Text style={styles.progressPercent}>{completionRate}%</Text>
            </View>
            <View style={styles.progressInfo}>
              <Text style={styles.progressTitle}>이번 주 완료율</Text>
              <Text style={styles.progressDetail}>
                총 {totalCount}개 중 {completedCount}개 완료
              </Text>
            </View>
          </View>

          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
          </View>

          <View style={styles.progressLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
              <Text style={styles.legendText}>완료 {completedCount}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.gray[300] }]} />
              <Text style={styles.legendText}>미완료 {pendingHomework.length}</Text>
            </View>
          </View>
        </Card>

        {/* Pending Homework */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>⏳ 미완료</Text>
            <Badge variant="warning" size="sm">{pendingHomework.length}개</Badge>
          </View>

          {pendingHomework.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>🎉</Text>
              <Text style={styles.emptyText}>모든 숙제를 완료했어요!</Text>
            </Card>
          ) : (
            pendingHomework.map((homework) => (
              <Card key={homework.id} style={styles.homeworkCard} variant="default">
                <View style={styles.homeworkHeader}>
                  <Badge variant="mint" size="sm">{homework.subject}</Badge>
                  <Text style={styles.dueDate}>{homework.dueDate}</Text>
                </View>
                <Text style={styles.homeworkTitle}>{homework.title}</Text>
              </Card>
            ))
          )}
        </View>

        {/* Completed Homework */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>✅ 완료</Text>
            <Badge variant="success" size="sm">{completedHomework.length}개</Badge>
          </View>

          {completedHomework.map((homework) => (
            <Card key={homework.id} style={styles.homeworkCard} variant="default">
              <View style={styles.homeworkHeader}>
                <Badge variant="mint" size="sm">{homework.subject}</Badge>
                <Text style={styles.completedTime}>{homework.completedAt}에 완료</Text>
              </View>
              <Text style={[styles.homeworkTitle, styles.completedTitle]}>
                {homework.title}
              </Text>
            </Card>
          ))}
        </View>

        {/* Tip */}
        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>💡 학부모 팁</Text>
          <Text style={styles.tipText}>
            자녀가 숙제를 완료하면 자동으로 알림을 받으실 수 있어요.{'\n'}
            설정에서 알림을 켜두세요!
          </Text>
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
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  progressCard: {
    padding: spacing[4],
    marginBottom: spacing[6],
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  progressCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.mint[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[4],
  },
  progressPercent: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.mint[500],
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  progressDetail: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.gray[100],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing[3],
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: 4,
  },
  progressLegend: {
    flexDirection: 'row',
    gap: spacing[4],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing[2],
  },
  legendText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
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
  homeworkCard: {
    padding: spacing[4],
    marginBottom: spacing[2],
  },
  homeworkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[2],
  },
  dueDate: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  completedTime: {
    fontSize: typography.fontSize.sm,
    color: colors.success,
  },
  homeworkTitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: colors.text.tertiary,
  },
  emptyCard: {
    padding: spacing[6],
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: spacing[2],
  },
  emptyText: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  tipBox: {
    backgroundColor: colors.mint[50],
    padding: spacing[4],
    borderRadius: borderRadius.lg,
  },
  tipTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.mint[500],
    marginBottom: spacing[2],
  },
  tipText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: 20,
  },
});
