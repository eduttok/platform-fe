import { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Badge, Avatar } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

interface Question {
  id: string;
  subject: string;
  content: string;
  answer?: string;
  answeredAt?: string;
  createdAt: string;
}

// Dummy data
const initialQuestions: Question[] = [
  {
    id: '1',
    subject: '수학',
    content: '이차방정식 풀 때 근의 공식 말고 인수분해로 푸는 건 언제 해요?',
    answer: '계수가 간단하고 인수분해가 가능한 형태일 때 인수분해로 풀면 더 빨라요. 예를 들어 x²+5x+6=0 같은 경우 (x+2)(x+3)=0으로 쉽게 풀 수 있어요.',
    answeredAt: '2시간 전',
    createdAt: '3시간 전',
  },
  {
    id: '2',
    subject: '영어',
    content: 'that이랑 which 관계대명사 차이가 뭐예요?',
    createdAt: '1시간 전',
  },
  {
    id: '3',
    subject: '과학',
    content: '광합성에서 빛 반응이랑 암반응 순서가 헷갈려요',
    answer: '빛 반응이 먼저 일어나요! 빛 반응에서 ATP와 NADPH를 만들고, 이것들을 사용해서 암반응(캘빈 회로)에서 포도당을 만들어요.',
    answeredAt: '어제',
    createdAt: '어제',
  },
];

const subjects = ['전체', '수학', '영어', '과학', '국어', '사회'];

export default function StudentQuestionsScreen() {
  const { user } = useAuthStore();
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [selectedSubject, setSelectedSubject] = useState('전체');
  const [newQuestion, setNewQuestion] = useState('');
  const [selectedQuestionSubject, setSelectedQuestionSubject] = useState('수학');
  const inputRef = useRef<TextInput>(null);

  const filteredQuestions = selectedSubject === '전체'
    ? questions
    : questions.filter(q => q.subject === selectedSubject);

  const handleSubmit = () => {
    if (!newQuestion.trim()) return;

    const question: Question = {
      id: Date.now().toString(),
      subject: selectedQuestionSubject,
      content: newQuestion.trim(),
      createdAt: '방금',
    };

    setQuestions([question, ...questions]);
    setNewQuestion('');
    inputRef.current?.blur();
  };

  const renderQuestion = ({ item }: { item: Question }) => (
    <View style={styles.questionContainer}>
      {/* My Question */}
      <View style={styles.myMessage}>
        <View style={styles.messageHeader}>
          <Badge variant="mint" size="sm">{item.subject}</Badge>
          <Text style={styles.messageTime}>{item.createdAt}</Text>
        </View>
        <View style={styles.myBubble}>
          <Text style={styles.myBubbleText}>{item.content}</Text>
        </View>
      </View>

      {/* Teacher's Answer */}
      {item.answer ? (
        <View style={styles.answerMessage}>
          <View style={styles.answerHeader}>
            <Avatar name="선생님" size="sm" />
            <Text style={styles.answerName}>선생님</Text>
            <Text style={styles.messageTime}>{item.answeredAt}</Text>
          </View>
          <View style={styles.answerBubble}>
            <Text style={styles.answerBubbleText}>{item.answer}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.waitingBadge}>
          <Text style={styles.waitingText}>⏳ 답변 대기중...</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>질문 노트</Text>
        <Text style={styles.subtitle}>선생님께 궁금한 점을 물어보세요</Text>
      </View>

      {/* Subject Filter */}
      <FlatList
        horizontal
        data={subjects}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.filterChip,
              selectedSubject === item && styles.filterChipActive,
            ]}
            onPress={() => setSelectedSubject(item)}
          >
            <Text style={[
              styles.filterChipText,
              selectedSubject === item && styles.filterChipTextActive,
            ]}>
              {item}
            </Text>
          </Pressable>
        )}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterContainer}
      />

      {/* Questions List */}
      <FlatList
        data={filteredQuestions}
        renderItem={renderQuestion}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        inverted
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>❓</Text>
            <Text style={styles.emptyText}>
              아직 질문이 없어요{'\n'}
              궁금한 점을 물어보세요!
            </Text>
          </View>
        }
      />

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.inputContainer}>
          {/* Subject Selector */}
          <FlatList
            horizontal
            data={subjects.filter(s => s !== '전체')}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.subjectChip,
                  selectedQuestionSubject === item && styles.subjectChipActive,
                ]}
                onPress={() => setSelectedQuestionSubject(item)}
              >
                <Text style={[
                  styles.subjectChipText,
                  selectedQuestionSubject === item && styles.subjectChipTextActive,
                ]}>
                  {item}
                </Text>
              </Pressable>
            )}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.subjectContainer}
          />

          {/* Input */}
          <View style={styles.inputRow}>
            <TextInput
              ref={inputRef}
              style={styles.textInput}
              placeholder="질문을 입력하세요..."
              placeholderTextColor={colors.text.tertiary}
              value={newQuestion}
              onChangeText={setNewQuestion}
              multiline
              maxLength={500}
            />
            <Pressable
              style={[
                styles.sendButton,
                !newQuestion.trim() && styles.sendButtonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={!newQuestion.trim()}
            >
              <Text style={styles.sendButtonText}>전송</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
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
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  filterContainer: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    backgroundColor: colors.background.primary,
    gap: spacing[2],
  },
  filterChip: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
    marginRight: spacing[2],
  },
  filterChipActive: {
    backgroundColor: colors.mint[400],
  },
  filterChipText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  filterChipTextActive: {
    color: colors.white,
    fontWeight: typography.fontWeight.medium,
  },
  listContent: {
    padding: spacing[4],
    gap: spacing[4],
  },
  questionContainer: {
    marginBottom: spacing[4],
  },
  myMessage: {
    alignItems: 'flex-end',
    marginBottom: spacing[2],
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginBottom: spacing[1],
  },
  messageTime: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
  },
  myBubble: {
    backgroundColor: colors.mint[400],
    padding: spacing[3],
    borderRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.sm,
    maxWidth: '80%',
  },
  myBubbleText: {
    fontSize: typography.fontSize.base,
    color: colors.white,
    lineHeight: 22,
  },
  answerMessage: {
    alignItems: 'flex-start',
  },
  answerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginBottom: spacing[1],
  },
  answerName: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  },
  answerBubble: {
    backgroundColor: colors.background.primary,
    padding: spacing[3],
    borderRadius: borderRadius.lg,
    borderTopLeftRadius: borderRadius.sm,
    maxWidth: '80%',
    marginLeft: spacing[10],
  },
  answerBubbleText: {
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    lineHeight: 22,
  },
  waitingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gray[100],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[3],
    borderRadius: borderRadius.full,
    marginLeft: spacing[10],
  },
  waitingText: {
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
    textAlign: 'center',
    lineHeight: 22,
  },
  inputContainer: {
    backgroundColor: colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
    paddingTop: spacing[2],
    paddingBottom: spacing[4],
  },
  subjectContainer: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    gap: spacing[2],
  },
  subjectChip: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
    marginRight: spacing[2],
  },
  subjectChipActive: {
    backgroundColor: colors.mint[100],
    borderWidth: 1,
    borderColor: colors.mint[300],
  },
  subjectChipText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  subjectChipTextActive: {
    color: colors.mint[500],
    fontWeight: typography.fontWeight.medium,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing[4],
    gap: spacing[2],
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: borderRadius.lg,
    padding: spacing[3],
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: colors.mint[400],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.lg,
  },
  sendButtonDisabled: {
    backgroundColor: colors.gray[200],
  },
  sendButtonText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
});
