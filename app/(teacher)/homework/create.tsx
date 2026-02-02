import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button, Input, Card } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

interface ClassOption {
  id: string;
  name: string;
  selected: boolean;
}

export default function CreateHomeworkScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notifyParent, setNotifyParent] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [classes, setClasses] = useState<ClassOption[]>([
    { id: '1', name: '초등 3반', selected: false },
    { id: '2', name: '초등 4반', selected: false },
    { id: '3', name: '중등 1반', selected: false },
    { id: '4', name: '중등 2반', selected: false },
  ]);

  const toggleClass = (id: string) => {
    setClasses(prev =>
      prev.map(c => (c.id === id ? { ...c, selected: !c.selected } : c))
    );
  };

  const selectedCount = classes.filter(c => c.selected).length;

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('알림', '숙제 내용을 입력해주세요.');
      return;
    }
    if (selectedCount === 0) {
      Alert.alert('알림', '대상 반을 선택해주세요.');
      return;
    }
    if (!dueDate) {
      Alert.alert('알림', '마감일을 선택해주세요.');
      return;
    }

    setIsLoading(true);

    // TODO: Implement actual API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('완료', '숙제가 등록되었습니다.', [
        { text: '확인', onPress: () => router.back() },
      ]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <Text style={styles.closeText}>취소</Text>
        </Pressable>
        <Text style={styles.title}>숙제 등록</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Class Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>대상 반 선택 *</Text>
          <View style={styles.classChips}>
            {classes.map((cls) => (
              <Pressable
                key={cls.id}
                style={[
                  styles.classChip,
                  cls.selected && styles.classChipSelected,
                ]}
                onPress={() => toggleClass(cls.id)}
              >
                <Text
                  style={[
                    styles.classChipText,
                    cls.selected && styles.classChipTextSelected,
                  ]}
                >
                  {cls.name}
                </Text>
              </Pressable>
            ))}
          </View>
          {selectedCount > 0 && (
            <Text style={styles.selectedCount}>{selectedCount}개 반 선택됨</Text>
          )}
        </View>

        {/* Homework Title */}
        <View style={styles.section}>
          <Input
            label="숙제 내용 *"
            placeholder="예: 수학 익힘책 p.42~45"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />
        </View>

        {/* Due Date */}
        <View style={styles.section}>
          <Input
            label="마감일 *"
            placeholder="YYYY-MM-DD"
            value={dueDate}
            onChangeText={setDueDate}
            keyboardType="numeric"
          />
          <View style={styles.quickDateButtons}>
            {['오늘', '내일', '이번 주'].map((label, idx) => (
              <Pressable
                key={label}
                style={styles.quickDateButton}
                onPress={() => {
                  const date = new Date();
                  if (idx === 1) date.setDate(date.getDate() + 1);
                  if (idx === 2) date.setDate(date.getDate() + (7 - date.getDay()));
                  setDueDate(date.toISOString().split('T')[0]);
                }}
              >
                <Text style={styles.quickDateText}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Input
            label="상세 설명 (선택)"
            placeholder="추가 안내사항을 입력하세요"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            style={styles.textArea}
          />
        </View>

        {/* Notify Toggle */}
        <Card style={styles.toggleCard}>
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleTitle}>학부모 알림</Text>
              <Text style={styles.toggleDescription}>
                숙제 등록 시 학부모에게 푸시 알림을 보냅니다
              </Text>
            </View>
            <Switch
              value={notifyParent}
              onValueChange={setNotifyParent}
              trackColor={{ false: colors.gray[200], true: colors.mint[200] }}
              thumbColor={notifyParent ? colors.mint[400] : colors.gray[400]}
            />
          </View>
        </Card>

        {/* Submit Button */}
        <Button
          fullWidth
          size="lg"
          onPress={handleSubmit}
          loading={isLoading}
          disabled={isLoading}
          style={styles.submitButton}
        >
          숙제 등록하기
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  closeButton: {
    padding: spacing[2],
  },
  closeText: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  placeholder: {
    width: 50,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing[4],
  },
  section: {
    marginBottom: spacing[6],
  },
  sectionTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  classChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  classChip: {
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  classChipSelected: {
    backgroundColor: colors.mint[100],
    borderColor: colors.mint[400],
  },
  classChipText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.secondary,
  },
  classChipTextSelected: {
    color: colors.mint[500],
  },
  selectedCount: {
    fontSize: typography.fontSize.sm,
    color: colors.mint[400],
    marginTop: spacing[2],
  },
  quickDateButtons: {
    flexDirection: 'row',
    gap: spacing[2],
    marginTop: spacing[2],
  },
  quickDateButton: {
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[3],
    backgroundColor: colors.gray[100],
    borderRadius: borderRadius.sm,
  },
  quickDateText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  toggleCard: {
    padding: spacing[4],
    marginBottom: spacing[6],
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleInfo: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  toggleDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  submitButton: {
    marginBottom: spacing[8],
  },
});
