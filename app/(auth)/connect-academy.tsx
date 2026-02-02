import { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';

const CODE_LENGTH = 6;

export default function ConnectAcademyScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const isTeacher = user?.role === 'teacher';

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];

    // Handle paste (multiple characters)
    if (text.length > 1) {
      const pastedCode = text.toUpperCase().slice(0, CODE_LENGTH).split('');
      pastedCode.forEach((char, i) => {
        if (index + i < CODE_LENGTH) {
          newCode[index + i] = char;
        }
      });
      setCode(newCode);

      // Focus last filled or next empty
      const nextIndex = Math.min(index + pastedCode.length, CODE_LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    // Single character
    const char = text.toUpperCase();
    newCode[index] = char;
    setCode(newCode);

    // Auto-focus next input
    if (char && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleConnect = async () => {
    const inviteCode = code.join('');

    if (inviteCode.length !== CODE_LENGTH) {
      setError('초대코드 6자리를 모두 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Find academy by invite code
      const { data: academy, error: academyError } = await supabase
        .from('academies')
        .select('id, name')
        .eq('invite_code', inviteCode)
        .single();

      if (academyError || !academy) {
        setError('유효하지 않은 초대코드입니다.');
        setIsLoading(false);
        return;
      }

      // Join academy
      const { error: joinError } = await supabase
        .from('academy_members')
        .insert({
          academy_id: academy.id,
          user_id: user?.id,
          role: user?.role || 'student',
        });

      if (joinError) {
        if (joinError.code === '23505') {
          setError('이미 가입된 학원입니다.');
        } else {
          setError('학원 연결 중 오류가 발생했습니다.');
        }
        setIsLoading(false);
        return;
      }

      Alert.alert(
        '연결 완료!',
        `${academy.name}에 연결되었습니다.`,
        [{ text: '확인', onPress: () => navigateToHome() }]
      );
    } catch (e) {
      setError('학원 연결 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAcademy = () => {
    // For teachers: navigate to create academy flow
    Alert.alert('알림', '학원 등록 기능은 준비 중입니다.');
  };

  const navigateToHome = () => {
    const role = user?.role;
    if (role === 'teacher') {
      router.replace('/(teacher)');
    } else if (role === 'student') {
      router.replace('/(student)');
    } else {
      router.replace('/(parent)');
    }
  };

  const handleSkip = () => {
    Alert.alert(
      '나중에 연결하기',
      '학원 연결 없이 앱을 둘러보시겠어요?\n일부 기능이 제한될 수 있습니다.',
      [
        { text: '취소', style: 'cancel' },
        { text: '확인', onPress: navigateToHome },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>🏫</Text>
          <Text style={styles.title}>학원 연결</Text>
          <Text style={styles.subtitle}>
            {isTeacher
              ? '학원을 등록하거나 초대코드로 참여하세요'
              : '선생님께 받은 초대코드를 입력하세요'}
          </Text>
        </View>

        {/* Code Input */}
        <View style={styles.codeContainer}>
          <Text style={styles.codeLabel}>초대코드 (6자리)</Text>
          <View style={styles.codeInputs}>
            {code.map((char, index) => (
              <TextInput
                key={index}
                ref={(ref) => { inputRefs.current[index] = ref; }}
                style={[
                  styles.codeInput,
                  char && styles.codeInputFilled,
                  error && styles.codeInputError,
                ]}
                value={char}
                onChangeText={(text) => handleCodeChange(text, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                maxLength={CODE_LENGTH - index} // Allow paste
                autoCapitalize="characters"
                keyboardType="default"
                textAlign="center"
                selectTextOnFocus
                accessibilityLabel={`초대코드 ${index + 1}번째 자리`}
              />
            ))}
          </View>
          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <Button
            fullWidth
            onPress={handleConnect}
            loading={isLoading}
            disabled={isLoading || code.some((c) => !c)}
          >
            학원 연결하기
          </Button>

          {isTeacher && (
            <Button
              variant="outline"
              fullWidth
              style={styles.secondaryButton}
              onPress={handleCreateAcademy}
            >
              새 학원 등록하기
            </Button>
          )}

          <Pressable onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>나중에 할게요</Text>
          </Pressable>
        </View>

        {/* Help */}
        <View style={styles.helpContainer}>
          <Text style={styles.helpTitle}>초대코드를 못 받았나요?</Text>
          <Text style={styles.helpText}>
            학원 선생님께 초대코드를 요청하세요.{'\n'}
            선생님이 학원 설정에서 초대코드를 확인할 수 있어요.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[8],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing[8],
  },
  emoji: {
    fontSize: 60,
    marginBottom: spacing[4],
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  codeContainer: {
    marginBottom: spacing[6],
  },
  codeLabel: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing[3],
    textAlign: 'center',
  },
  codeInputs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[2],
  },
  codeInput: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderColor: colors.gray[200],
    borderRadius: borderRadius.md,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    backgroundColor: colors.background.secondary,
  },
  codeInputFilled: {
    borderColor: colors.mint[300],
    backgroundColor: colors.mint[50],
  },
  codeInputError: {
    borderColor: colors.error,
    backgroundColor: '#fee2e2',
  },
  errorText: {
    fontSize: typography.fontSize.sm,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing[3],
  },
  buttons: {
    marginBottom: spacing[8],
  },
  secondaryButton: {
    marginTop: spacing[3],
  },
  skipButton: {
    alignItems: 'center',
    marginTop: spacing[4],
    padding: spacing[2],
  },
  skipText: {
    fontSize: typography.fontSize.base,
    color: colors.text.tertiary,
  },
  helpContainer: {
    backgroundColor: colors.gray[50],
    padding: spacing[4],
    borderRadius: borderRadius.lg,
  },
  helpTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  helpText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: 20,
  },
});
