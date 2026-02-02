import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Badge, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface Homework {
  id: string;
  title: string;
  subject: string;
  description?: string;
  dueDate: string;
  completed: boolean;
  completedAt?: string;
}

// Dummy data
const initialHomework: Homework[] = [
  { id: '1', title: '수학 익힘책 p.42~45', subject: '수학', dueDate: '2024-01-15', completed: false },
  { id: '2', title: '영어 단어 암기 Day 5', subject: '영어', dueDate: '2024-01-15', completed: true, completedAt: '14:30' },
  { id: '3', title: '과학 실험 보고서', subject: '과학', description: '광합성 실험 결과 정리', dueDate: '2024-01-16', completed: false },
  { id: '4', title: '국어 독서록', subject: '국어', dueDate: '2024-01-17', completed: false },
  { id: '5', title: '사회 신문 스크랩', subject: '사회', dueDate: '2024-01-14', completed: true, completedAt: '어제' },
];

type TabType = 'pending' | 'completed';

function getDDay(dateStr: string): { text: string; isOverdue: boolean } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(dateStr);
  const diff = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diff === 0) return { text: '오늘 마감', isOverdue: false };
  if (diff < 0) return { text: `${Math.abs(diff)}일 지남`, isOverdue: true };
  if (diff === 1) return { text: '내일 마감', isOverdue: false };
  return { text: `D-${diff}`, isOverdue: false };
}

export default function StudentHomeworkScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('pending');
  const [homework, setHomework] = useState<Homework[]>(initialHomework);

  const pendingHomework = homework.filter(h => !h.completed);
  const completedHomework = homework.filter(h => h.completed);

  const handleComplete = (id: string) => {
    Alert.alert(
      '숙제 완료',
      '이 숙제를 완료했나요?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '완료!',
          onPress: () => {
            setHomework(prev =>
              prev.map(h =>
                h.id === id
                  ? { ...h, completed: true, completedAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) }
                  : h
              )
            );
            // Show celebration
            Alert.alert('🎉 잘했어요!', '숙제를 완료했습니다.\n부모님께 알림이 전송됩니다.');
          },
        },
      ]
    );
  };

  const renderHomework = ({ item }: { item: Homework }) => {
    const dDay = getDDay(item.dueDate);

    return (
      <Card style={styles.homeworkCard} variant="default">
        <View style={styles.cardHeader}>
          <Badge variant="mint" size="sm">{item.subject}</Badge>
          {!item.completed && (
            <Badge
              variant={dDay.isOverdue ? 'error' : 'default'}
              size="sm"
            >
              {dDay.text}
            </Badge>
          )}
        </View>

        <Text style={styles.homeworkTitle}>{item.title}</Text>
        {item.description && (
          <Text style={styles.homeworkDescription}>{item.description}</Text>
        )}

        {item.completed ? (
          <View style={styles.completedInfo}>
            <Text style={styles.completedText}>✅ {item.completedAt}에 완료</Text>
          </View>
        ) : (
          <Button
            fullWidth
            variant={dDay.isOverdue ? 'warning' : 'primary'}
            onPress={() => handleComplete(item.id)}
          >
            완료했어요! 🎉
          </Button>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>숙제</Text>
        <Text style={styles.subtitle}>
          {pendingHomework.length}개 남음
        </Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[styles.tab, activeTab === 'pending' && styles.tabActive]}
          onPress={() => setActiveTab('pending')}
        >
          <Text style={[styles.tabText, activeTab === 'pending' && styles.tabTextActive]}>
            할 일 ({pendingHomework.length})
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'completed' && styles.tabActive]}
          onPress={() => setActiveTab('completed')}
        >
          <Text style={[styles.tabText, activeTab === 'completed' && styles.tabTextActive]}>
            완료 ({completedHomework.length})
          </Text>
        </Pressable>
      </View>

      {/* List */}
      <FlatList
        data={activeTab === 'pending' ? pendingHomework : completedHomework}
        renderItem={renderHomework}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>
              {activeTab === 'pending' ? '🎉' : '📝'}
            </Text>
            <Text style={styles.emptyText}>
              {activeTab === 'pending'
                ? '모든 숙제를 완료했어요!'
                : '아직 완료한 숙제가 없어요'}
            </Text>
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
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  tab: {
    flex: 1,
    paddingVertical: spacing[3],
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.mint[400],
  },
  tabText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.tertiary,
  },
  tabTextActive: {
    color: colors.mint[400],
    fontWeight: typography.fontWeight.semibold,
  },
  listContent: {
    padding: spacing[4],
    gap: spacing[3],
  },
  homeworkCard: {
    padding: spacing[4],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[2],
  },
  homeworkTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  homeworkDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing[4],
  },
  completedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  completedText: {
    fontSize: typography.fontSize.sm,
    color: colors.success,
    fontWeight: typography.fontWeight.medium,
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
