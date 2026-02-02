import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Card, Badge, Avatar, Button } from '@/components/ui';
import { colors, typography, spacing, shadows } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

// Dummy data - 나중에 실제 데이터로 교체
const todayStats = {
  present: 24,
  absent: 2,
  stay: 8,
};

const homeworkProgress = {
  completed: 18,
  total: 26,
};

const recentQuestions = [
  { id: '1', student: '김민수', subject: '수학', content: '이차방정식 풀이 방법이 헷갈려요', time: '10분 전' },
  { id: '2', student: '이서연', subject: '영어', content: '관계대명사 that과 which 차이가 뭐예요?', time: '30분 전' },
  { id: '3', student: '박지훈', subject: '과학', content: '광합성 과정을 다시 설명해주세요', time: '1시간 전' },
];

export default function TeacherDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();

  const today = new Date();
  const formattedDate = `${today.getMonth() + 1}월 ${today.getDate()}일 ${['일', '월', '화', '수', '목', '금', '토'][today.getDay()]}요일`;

  const progressPercent = Math.round((homeworkProgress.completed / homeworkProgress.total) * 100);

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
            <Text style={styles.greeting}>안녕하세요, {user?.name || '선생님'}! 👋</Text>
            <Text style={styles.date}>{formattedDate}</Text>
          </View>
          <Avatar name={user?.name || '선생님'} size="md" source={user?.avatar_url} />
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard} variant="elevated">
            <Text style={styles.statEmoji}>✅</Text>
            <Text style={styles.statValue}>{todayStats.present}</Text>
            <Text style={styles.statLabel}>출석</Text>
          </Card>
          <Card style={styles.statCard} variant="elevated">
            <Text style={styles.statEmoji}>❌</Text>
            <Text style={[styles.statValue, { color: colors.error }]}>{todayStats.absent}</Text>
            <Text style={styles.statLabel}>결석</Text>
          </Card>
          <Card style={styles.statCard} variant="elevated">
            <Text style={styles.statEmoji}>🌙</Text>
            <Text style={[styles.statValue, { color: colors.mint[400] }]}>{todayStats.stay}</Text>
            <Text style={styles.statLabel}>잔류</Text>
          </Card>
        </View>

        {/* Homework Progress */}
        <Card style={styles.section} variant="elevated">
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📚 숙제 완료 현황</Text>
            <Text style={styles.sectionSubtitle}>오늘 마감</Text>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {homeworkProgress.completed}/{homeworkProgress.total}명 완료 ({progressPercent}%)
            </Text>
          </View>
          <Pressable
            style={styles.linkButton}
            onPress={() => router.push('/(teacher)/homework')}
          >
            <Text style={styles.linkButtonText}>미완료 학생 보기 →</Text>
          </Pressable>
        </Card>

        {/* Recent Questions */}
        <Card style={styles.section} variant="elevated">
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>❓ 새 질문</Text>
            <Badge variant="error" size="sm">{recentQuestions.length}</Badge>
          </View>
          {recentQuestions.map((question) => (
            <Pressable key={question.id} style={styles.questionItem}>
              <Avatar name={question.student} size="sm" />
              <View style={styles.questionContent}>
                <View style={styles.questionHeader}>
                  <Text style={styles.questionStudent}>{question.student}</Text>
                  <Badge variant="mint" size="sm">{question.subject}</Badge>
                </View>
                <Text style={styles.questionText} numberOfLines={1}>
                  {question.content}
                </Text>
                <Text style={styles.questionTime}>{question.time}</Text>
              </View>
            </Pressable>
          ))}
          <Pressable style={styles.linkButton}>
            <Text style={styles.linkButtonText}>모든 질문 보기 →</Text>
          </Pressable>
        </Card>

        {/* Quick Action */}
        <Button
          fullWidth
          size="lg"
          style={styles.actionButton}
          onPress={() => router.push('/(teacher)/homework/create')}
        >
          ✏️ 숙제 등록하기
        </Button>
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
  date: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing[3],
    marginBottom: spacing[4],
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing[4],
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: spacing[2],
  },
  statValue: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  section: {
    marginBottom: spacing[4],
    padding: spacing[4],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  sectionSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  progressContainer: {
    marginBottom: spacing[3],
  },
  progressBar: {
    height: 12,
    backgroundColor: colors.gray[100],
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: spacing[2],
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.mint[300],
    borderRadius: 6,
  },
  progressText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  linkButton: {
    paddingVertical: spacing[2],
  },
  linkButtonText: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[400],
    fontWeight: typography.fontWeight.medium,
  },
  questionItem: {
    flexDirection: 'row',
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  questionContent: {
    flex: 1,
    marginLeft: spacing[3],
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginBottom: spacing[1],
  },
  questionStudent: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  },
  questionText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing[1],
  },
  questionTime: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
  },
  actionButton: {
    marginTop: spacing[2],
  },
});
