import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Badge } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface Exam {
  id: string;
  title: string;
  subject: string;
  date: string;
  score: number;
  maxScore: number;
  rank?: string;
}

interface WrongAnswer {
  id: string;
  examId: string;
  questionNumber: number;
  category: string;
  questionText?: string;
  hint?: string;
  reviewed: boolean;
}

// Dummy data
const exams: Exam[] = [
  { id: '1', title: '1월 월말평가', subject: '수학', date: '2024-01-10', score: 85, maxScore: 100, rank: '상위 20%' },
  { id: '2', title: '단원평가 3단원', subject: '수학', date: '2024-01-05', score: 92, maxScore: 100, rank: '상위 10%' },
  { id: '3', title: '영어 단어시험', subject: '영어', date: '2024-01-08', score: 18, maxScore: 20 },
  { id: '4', title: '과학 퀴즈', subject: '과학', date: '2024-01-03', score: 78, maxScore: 100 },
];

const wrongAnswers: WrongAnswer[] = [
  { id: '1', examId: '1', questionNumber: 5, category: '연산 실수', hint: '분수 계산 다시 확인', reviewed: false },
  { id: '2', examId: '1', questionNumber: 12, category: '개념 부족', hint: '이차방정식 근의 공식 복습', reviewed: true },
  { id: '3', examId: '1', questionNumber: 18, category: '문제 이해', hint: '문제를 천천히 다시 읽어보기', reviewed: false },
  { id: '4', examId: '4', questionNumber: 8, category: '개념 부족', hint: '광합성 과정 복습 필요', reviewed: false },
];

function getScoreColor(score: number, maxScore: number): string {
  const percent = (score / maxScore) * 100;
  if (percent >= 90) return colors.success;
  if (percent >= 70) return colors.mint[400];
  if (percent >= 50) return colors.warning;
  return colors.error;
}

function getCategoryColor(category: string): 'error' | 'warning' | 'info' {
  if (category === '연산 실수') return 'warning';
  if (category === '개념 부족') return 'error';
  return 'info';
}

export default function StudentGradesScreen() {
  const [selectedExam, setSelectedExam] = useState<string | null>(null);

  const selectedExamData = exams.find(e => e.id === selectedExam);
  const examWrongAnswers = wrongAnswers.filter(w => w.examId === selectedExam);

  // Calculate stats
  const averageScore = exams.reduce((sum, e) => sum + (e.score / e.maxScore) * 100, 0) / exams.length;
  const unreviewedCount = wrongAnswers.filter(w => !w.reviewed).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>성적</Text>
        </View>

        {/* Stats Summary */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard} variant="elevated">
            <Text style={styles.statEmoji}>📊</Text>
            <Text style={styles.statValue}>{Math.round(averageScore)}점</Text>
            <Text style={styles.statLabel}>평균 점수</Text>
          </Card>
          <Card style={styles.statCard} variant="elevated">
            <Text style={styles.statEmoji}>📝</Text>
            <Text style={styles.statValue}>{exams.length}회</Text>
            <Text style={styles.statLabel}>총 시험</Text>
          </Card>
          <Card style={styles.statCard} variant="elevated">
            <Text style={styles.statEmoji}>❌</Text>
            <Text style={[styles.statValue, { color: unreviewedCount > 0 ? colors.error : colors.success }]}>
              {unreviewedCount}개
            </Text>
            <Text style={styles.statLabel}>복습 필요</Text>
          </Card>
        </View>

        {/* Recent Exams */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>최근 시험</Text>
          {exams.map((exam) => (
            <Pressable
              key={exam.id}
              onPress={() => setSelectedExam(selectedExam === exam.id ? null : exam.id)}
            >
              <Card
                style={[
                  styles.examCard,
                  selectedExam === exam.id && styles.examCardSelected,
                ]}
                variant="default"
              >
                <View style={styles.examHeader}>
                  <View style={styles.examInfo}>
                    <Badge variant="mint" size="sm">{exam.subject}</Badge>
                    <Text style={styles.examTitle}>{exam.title}</Text>
                    <Text style={styles.examDate}>{exam.date}</Text>
                  </View>
                  <View style={styles.scoreContainer}>
                    <Text style={[styles.scoreText, { color: getScoreColor(exam.score, exam.maxScore) }]}>
                      {exam.score}
                    </Text>
                    <Text style={styles.maxScore}>/{exam.maxScore}</Text>
                  </View>
                </View>
                {exam.rank && (
                  <View style={styles.rankBadge}>
                    <Text style={styles.rankText}>🏆 {exam.rank}</Text>
                  </View>
                )}

                {/* Wrong Answers for selected exam */}
                {selectedExam === exam.id && examWrongAnswers.length > 0 && (
                  <View style={styles.wrongAnswersSection}>
                    <Text style={styles.wrongAnswersTitle}>📌 오답 노트</Text>
                    {examWrongAnswers.map((wrong) => (
                      <View key={wrong.id} style={styles.wrongItem}>
                        <View style={styles.wrongHeader}>
                          <Text style={styles.wrongNumber}>{wrong.questionNumber}번</Text>
                          <Badge variant={getCategoryColor(wrong.category)} size="sm">
                            {wrong.category}
                          </Badge>
                          {wrong.reviewed && (
                            <Text style={styles.reviewedText}>✓ 복습완료</Text>
                          )}
                        </View>
                        {wrong.hint && (
                          <Text style={styles.wrongHint}>💡 {wrong.hint}</Text>
                        )}
                      </View>
                    ))}
                  </View>
                )}
              </Card>
            </Pressable>
          ))}
        </View>

        {/* Wrong Answer Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>오답 분석</Text>
          <Card style={styles.analysisCard} variant="elevated">
            <View style={styles.analysisRow}>
              <View style={[styles.analysisDot, { backgroundColor: colors.warning }]} />
              <Text style={styles.analysisLabel}>연산 실수</Text>
              <Text style={styles.analysisCount}>
                {wrongAnswers.filter(w => w.category === '연산 실수').length}개
              </Text>
            </View>
            <View style={styles.analysisRow}>
              <View style={[styles.analysisDot, { backgroundColor: colors.error }]} />
              <Text style={styles.analysisLabel}>개념 부족</Text>
              <Text style={styles.analysisCount}>
                {wrongAnswers.filter(w => w.category === '개념 부족').length}개
              </Text>
            </View>
            <View style={styles.analysisRow}>
              <View style={[styles.analysisDot, { backgroundColor: colors.info }]} />
              <Text style={styles.analysisLabel}>문제 이해</Text>
              <Text style={styles.analysisCount}>
                {wrongAnswers.filter(w => w.category === '문제 이해').length}개
              </Text>
            </View>
          </Card>
          <Text style={styles.tipText}>
            💡 개념 부족 문제가 많아요. 해당 단원을 다시 복습해보세요!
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
    paddingBottom: spacing[8],
  },
  header: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    paddingBottom: spacing[4],
    backgroundColor: colors.background.primary,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: spacing[4],
    gap: spacing[3],
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing[4],
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: spacing[2],
  },
  statValue: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  section: {
    paddingHorizontal: spacing[4],
    marginBottom: spacing[6],
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  examCard: {
    padding: spacing[4],
    marginBottom: spacing[3],
  },
  examCardSelected: {
    borderWidth: 2,
    borderColor: colors.mint[300],
  },
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  examInfo: {
    flex: 1,
  },
  examTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginTop: spacing[2],
  },
  examDate: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreText: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
  },
  maxScore: {
    fontSize: typography.fontSize.base,
    color: colors.text.tertiary,
  },
  rankBadge: {
    backgroundColor: colors.peach[50],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[2],
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: spacing[2],
  },
  rankText: {
    fontSize: typography.fontSize.sm,
    color: colors.peach[300],
    fontWeight: typography.fontWeight.medium,
  },
  wrongAnswersSection: {
    marginTop: spacing[4],
    paddingTop: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  wrongAnswersTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  wrongItem: {
    backgroundColor: colors.gray[50],
    padding: spacing[3],
    borderRadius: borderRadius.md,
    marginBottom: spacing[2],
  },
  wrongHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  wrongNumber: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  reviewedText: {
    fontSize: typography.fontSize.xs,
    color: colors.success,
    marginLeft: 'auto',
  },
  wrongHint: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginTop: spacing[2],
  },
  analysisCard: {
    padding: spacing[4],
  },
  analysisRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
  analysisDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing[3],
  },
  analysisLabel: {
    flex: 1,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  analysisCount: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  tipText: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[500],
    marginTop: spacing[3],
    backgroundColor: colors.mint[50],
    padding: spacing[3],
    borderRadius: borderRadius.md,
  },
});
