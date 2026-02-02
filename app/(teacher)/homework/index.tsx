import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Card, Badge, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface Homework {
  id: string;
  title: string;
  className: string;
  dueDate: string;
  completedCount: number;
  totalCount: number;
}

// Dummy data
const homeworkList: Homework[] = [
  {
    id: '1',
    title: '수학 익힘책 p.42~45',
    className: '초등 3반',
    dueDate: '2024-01-15',
    completedCount: 8,
    totalCount: 12,
  },
  {
    id: '2',
    title: '영어 단어 암기 Day 5',
    className: '초등 4반',
    dueDate: '2024-01-15',
    completedCount: 15,
    totalCount: 15,
  },
  {
    id: '3',
    title: '과학 실험 보고서 작성',
    className: '중등 1반',
    dueDate: '2024-01-16',
    completedCount: 3,
    totalCount: 10,
  },
  {
    id: '4',
    title: '국어 독서록 제출',
    className: '초등 3반',
    dueDate: '2024-01-17',
    completedCount: 0,
    totalCount: 12,
  },
];

function getDDay(dateStr: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(dateStr);
  const diff = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diff === 0) return 'D-Day';
  if (diff < 0) return `D+${Math.abs(diff)}`;
  return `D-${diff}`;
}

export default function HomeworkListScreen() {
  const router = useRouter();

  const renderHomework = ({ item }: { item: Homework }) => {
    const dDay = getDDay(item.dueDate);
    const isOverdue = dDay.startsWith('D+');
    const isComplete = item.completedCount === item.totalCount;
    const progressPercent = Math.round((item.completedCount / item.totalCount) * 100);

    return (
      <Pressable onPress={() => router.push(`/(teacher)/homework/${item.id}`)}>
        <Card style={styles.homeworkCard} variant="elevated">
          <View style={styles.cardHeader}>
            <View style={styles.cardTitleRow}>
              <Text style={styles.homeworkTitle} numberOfLines={1}>{item.title}</Text>
              <Badge
                variant={isComplete ? 'success' : isOverdue ? 'error' : 'default'}
                size="sm"
              >
                {dDay}
              </Badge>
            </View>
            <Text style={styles.className}>{item.className}</Text>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progressPercent}%` },
                  isComplete && styles.progressComplete,
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {item.completedCount}/{item.totalCount}명 완료
            </Text>
          </View>

          {!isComplete && (
            <Pressable style={styles.notifyButton}>
              <Text style={styles.notifyButtonText}>미완료 학생 알림 보내기</Text>
            </Pressable>
          )}
        </Card>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>숙제 관리</Text>
        <Button
          size="sm"
          onPress={() => router.push('/(teacher)/homework/create')}
        >
          + 등록
        </Button>
      </View>

      {/* Stats Summary */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{homeworkList.length}</Text>
          <Text style={styles.statLabel}>전체</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.success }]}>
            {homeworkList.filter(h => h.completedCount === h.totalCount).length}
          </Text>
          <Text style={styles.statLabel}>완료</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.warning }]}>
            {homeworkList.filter(h => getDDay(h.dueDate) === 'D-Day').length}
          </Text>
          <Text style={styles.statLabel}>오늘 마감</Text>
        </View>
      </View>

      {/* Homework List */}
      <FlatList
        data={homeworkList}
        renderItem={renderHomework}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📝</Text>
            <Text style={styles.emptyText}>등록된 숙제가 없습니다</Text>
            <Button
              variant="outline"
              onPress={() => router.push('/(teacher)/homework/create')}
            >
              숙제 등록하기
            </Button>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[4],
    backgroundColor: colors.background.primary,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.background.primary,
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  listContent: {
    padding: spacing[4],
    gap: spacing[3],
  },
  homeworkCard: {
    padding: spacing[4],
  },
  cardHeader: {
    marginBottom: spacing[3],
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[1],
  },
  homeworkTitle: {
    flex: 1,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginRight: spacing[2],
  },
  className: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  progressSection: {
    marginBottom: spacing[3],
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.gray[100],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing[2],
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.mint[300],
    borderRadius: 4,
  },
  progressComplete: {
    backgroundColor: colors.success,
  },
  progressText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  notifyButton: {
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[3],
    backgroundColor: colors.peach[50],
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  notifyButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.peach[300],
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
    marginBottom: spacing[4],
  },
});
