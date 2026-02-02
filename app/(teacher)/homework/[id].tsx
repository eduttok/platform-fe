import { View, Text, StyleSheet, ScrollView, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Card, Avatar, Badge, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface Student {
  id: string;
  name: string;
  avatarUrl?: string;
  completed: boolean;
  completedAt?: string;
}

// Dummy data
const homeworkDetail = {
  id: '1',
  title: '수학 익힘책 p.42~45',
  className: '초등 3반',
  description: '42페이지부터 45페이지까지 풀어오세요. 오답은 다시 풀어보기!',
  dueDate: '2024-01-15',
  createdAt: '2024-01-13',
};

const students: Student[] = [
  { id: '1', name: '김민수', completed: true, completedAt: '14:30' },
  { id: '2', name: '이서연', completed: true, completedAt: '15:20' },
  { id: '3', name: '박지훈', completed: false },
  { id: '4', name: '최예은', completed: true, completedAt: '16:45' },
  { id: '5', name: '정하늘', completed: false },
  { id: '6', name: '강도윤', completed: false },
  { id: '7', name: '윤서준', completed: true, completedAt: '17:00' },
  { id: '8', name: '임수빈', completed: false },
];

export default function HomeworkDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const completedStudents = students.filter(s => s.completed);
  const incompleteStudents = students.filter(s => !s.completed);
  const progressPercent = Math.round((completedStudents.length / students.length) * 100);

  const handleNotifyAll = () => {
    // TODO: Send notification to all incomplete students
    console.log('Sending notification to incomplete students');
  };

  const handleNotifyOne = (studentId: string) => {
    // TODO: Send notification to specific student
    console.log('Sending notification to student:', studentId);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← 뒤로</Text>
        </Pressable>
        <Text style={styles.headerTitle}>완료 현황</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Homework Info */}
        <Card style={styles.infoCard} variant="elevated">
          <Text style={styles.homeworkTitle}>{homeworkDetail.title}</Text>
          <View style={styles.infoRow}>
            <Badge variant="mint" size="sm">{homeworkDetail.className}</Badge>
            <Text style={styles.dueDate}>마감: {homeworkDetail.dueDate}</Text>
          </View>
          {homeworkDetail.description && (
            <Text style={styles.description}>{homeworkDetail.description}</Text>
          )}
        </Card>

        {/* Progress Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercent}>{progressPercent}%</Text>
            <Text style={styles.progressLabel}>완료율</Text>
          </View>
          <View style={styles.statsDetails}>
            <View style={styles.statRow}>
              <View style={[styles.statDot, { backgroundColor: colors.success }]} />
              <Text style={styles.statText}>완료: {completedStudents.length}명</Text>
            </View>
            <View style={styles.statRow}>
              <View style={[styles.statDot, { backgroundColor: colors.gray[300] }]} />
              <Text style={styles.statText}>미완료: {incompleteStudents.length}명</Text>
            </View>
          </View>
        </View>

        {/* Completed Students */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>✅ 완료한 학생</Text>
            <Text style={styles.sectionCount}>{completedStudents.length}명</Text>
          </View>
          <View style={styles.avatarChips}>
            {completedStudents.map((student) => (
              <View key={student.id} style={styles.avatarChip}>
                <Avatar name={student.name} size="xs" source={student.avatarUrl} />
                <Text style={styles.avatarChipText}>{student.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Incomplete Students */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>⏳ 미완료 학생</Text>
            <Text style={styles.sectionCount}>{incompleteStudents.length}명</Text>
          </View>

          {incompleteStudents.length > 0 && (
            <Button
              variant="secondary"
              fullWidth
              style={styles.notifyAllButton}
              onPress={handleNotifyAll}
            >
              🔔 일괄 알림 보내기
            </Button>
          )}

          <View style={styles.studentList}>
            {incompleteStudents.map((student) => (
              <View key={student.id} style={styles.studentItem}>
                <Avatar name={student.name} size="sm" source={student.avatarUrl} />
                <Text style={styles.studentName}>{student.name}</Text>
                <Pressable
                  style={styles.notifyButton}
                  onPress={() => handleNotifyOne(student.id)}
                >
                  <Text style={styles.notifyButtonText}>알림</Text>
                </Pressable>
              </View>
            ))}
          </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[4],
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  backButton: {
    padding: spacing[2],
  },
  backText: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing[4],
  },
  infoCard: {
    padding: spacing[4],
    marginBottom: spacing[4],
  },
  homeworkTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    marginBottom: spacing[3],
  },
  dueDate: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  description: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    marginBottom: spacing[4],
  },
  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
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
  progressLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.mint[400],
  },
  statsDetails: {
    flex: 1,
    gap: spacing[2],
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing[2],
  },
  statText: {
    fontSize: typography.fontSize.base,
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
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  sectionCount: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  avatarChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  avatarChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mint[50],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[2],
    paddingRight: spacing[3],
    borderRadius: borderRadius.full,
    gap: spacing[2],
  },
  avatarChipText: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[500],
    fontWeight: typography.fontWeight.medium,
  },
  notifyAllButton: {
    marginBottom: spacing[3],
  },
  studentList: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  studentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  studentName: {
    flex: 1,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    marginLeft: spacing[3],
  },
  notifyButton: {
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[3],
    backgroundColor: colors.peach[50],
    borderRadius: borderRadius.sm,
  },
  notifyButtonText: {
    fontSize: typography.fontSize.sm,
    color: colors.peach[300],
    fontWeight: typography.fontWeight.medium,
  },
});
