import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Button, Badge } from '@/components/ui';
import { colors, typography, spacing, borderRadius, shadows } from '@/constants/theme';

type StayTime = '19:00' | '20:00' | '21:00' | '22:00';

interface StayRequest {
  untilTime: StayTime;
  reason?: string;
  parentConfirmed: boolean;
  createdAt: string;
}

const timeOptions: { time: StayTime; label: string }[] = [
  { time: '19:00', label: '19시' },
  { time: '20:00', label: '20시' },
  { time: '21:00', label: '21시' },
  { time: '22:00', label: '22시' },
];

export default function StudentStayScreen() {
  const [hasRequest, setHasRequest] = useState(false);
  const [currentRequest, setCurrentRequest] = useState<StayRequest | null>(null);
  const [selectedTime, setSelectedTime] = useState<StayTime | null>(null);
  const [reason, setReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!selectedTime) {
      Alert.alert('알림', '잔류 시간을 선택해주세요.');
      return;
    }

    setIsLoading(true);

    // TODO: API call
    setTimeout(() => {
      setIsLoading(false);
      const newRequest: StayRequest = {
        untilTime: selectedTime,
        reason: reason || undefined,
        parentConfirmed: false,
        createdAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      };
      setCurrentRequest(newRequest);
      setHasRequest(true);
      Alert.alert('신청 완료!', '잔류 신청이 완료되었습니다.\n부모님께 확인 알림이 전송됩니다.');
    }, 1000);
  };

  const handleCancel = () => {
    Alert.alert(
      '신청 취소',
      '잔류 신청을 취소하시겠습니까?',
      [
        { text: '아니오', style: 'cancel' },
        {
          text: '취소하기',
          style: 'destructive',
          onPress: () => {
            setHasRequest(false);
            setCurrentRequest(null);
            setSelectedTime(null);
            setReason('');
          },
        },
      ]
    );
  };

  // Show current request status
  if (hasRequest && currentRequest) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.statusContainer}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusEmoji}>🌙</Text>
            <Text style={styles.statusTitle}>잔류 신청 완료</Text>
          </View>

          <Card style={styles.statusCard} variant="elevated">
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>신청 시간</Text>
              <Text style={styles.statusValue}>{currentRequest.untilTime}까지</Text>
            </View>
            {currentRequest.reason && (
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>사유</Text>
                <Text style={styles.statusValue}>{currentRequest.reason}</Text>
              </View>
            )}
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>신청 시각</Text>
              <Text style={styles.statusValue}>{currentRequest.createdAt}</Text>
            </View>

            <View style={styles.confirmStatus}>
              {currentRequest.parentConfirmed ? (
                <View style={styles.confirmedBadge}>
                  <Text style={styles.confirmedText}>✅ 부모님이 확인했어요</Text>
                </View>
              ) : (
                <View style={styles.pendingBadge}>
                  <Text style={styles.pendingText}>⏳ 부모님 확인 대기중...</Text>
                </View>
              )}
            </View>
          </Card>

          <Button
            variant="outline"
            fullWidth
            style={styles.cancelButton}
            onPress={handleCancel}
          >
            신청 취소하기
          </Button>

          <Text style={styles.infoText}>
            부모님이 알림을 확인하시면 상태가 업데이트됩니다.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Show request form
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.formContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>🌙</Text>
          <Text style={styles.title}>잔류 신청</Text>
          <Text style={styles.subtitle}>
            오늘 학원에 더 남아서 공부하고 싶다면{'\n'}
            아래에서 시간을 선택해주세요
          </Text>
        </View>

        {/* Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>몇 시까지 남을까요?</Text>
          <View style={styles.timeGrid}>
            {timeOptions.map((option) => (
              <Pressable
                key={option.time}
                style={[
                  styles.timeOption,
                  selectedTime === option.time && styles.timeOptionSelected,
                ]}
                onPress={() => setSelectedTime(option.time)}
              >
                <Text style={[
                  styles.timeText,
                  selectedTime === option.time && styles.timeTextSelected,
                ]}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Reason Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>사유 (선택)</Text>
          <TextInput
            style={styles.reasonInput}
            placeholder="예: 수학 보충, 시험 공부"
            placeholderTextColor={colors.text.tertiary}
            value={reason}
            onChangeText={setReason}
            maxLength={50}
          />
        </View>

        {/* Submit Button */}
        <Button
          fullWidth
          size="lg"
          onPress={handleSubmit}
          loading={isLoading}
          disabled={!selectedTime || isLoading}
          style={styles.submitButton}
        >
          잔류 신청하기
        </Button>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>📢 알려드려요</Text>
          <Text style={styles.infoContent}>
            • 신청하면 부모님께 알림이 전송됩니다{'\n'}
            • 부모님 확인 후 잔류가 확정됩니다{'\n'}
            • 신청 후에도 취소할 수 있어요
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
  formContainer: {
    flex: 1,
    padding: spacing[4],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing[8],
  },
  headerEmoji: {
    fontSize: 60,
    marginBottom: spacing[4],
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    marginBottom: spacing[6],
  },
  sectionTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[3],
  },
  timeOption: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: spacing[4],
    borderRadius: borderRadius.lg,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  timeOptionSelected: {
    backgroundColor: colors.mint[100],
    borderColor: colors.mint[400],
  },
  timeText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.secondary,
  },
  timeTextSelected: {
    color: colors.mint[500],
  },
  reasonInput: {
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: borderRadius.md,
    padding: spacing[4],
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  submitButton: {
    marginBottom: spacing[6],
  },
  infoBox: {
    backgroundColor: colors.mint[50],
    padding: spacing[4],
    borderRadius: borderRadius.lg,
  },
  infoTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.mint[500],
    marginBottom: spacing[2],
  },
  infoContent: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  // Status View Styles
  statusContainer: {
    flex: 1,
    padding: spacing[4],
    alignItems: 'center',
  },
  statusHeader: {
    alignItems: 'center',
    marginBottom: spacing[6],
    marginTop: spacing[8],
  },
  statusEmoji: {
    fontSize: 80,
    marginBottom: spacing[4],
  },
  statusTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  statusCard: {
    width: '100%',
    padding: spacing[4],
    marginBottom: spacing[6],
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  statusLabel: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  statusValue: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  confirmStatus: {
    marginTop: spacing[4],
    alignItems: 'center',
  },
  confirmedBadge: {
    backgroundColor: '#dcfce7',
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.full,
  },
  confirmedText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: '#166534',
  },
  pendingBadge: {
    backgroundColor: '#fef3c7',
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.full,
  },
  pendingText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: '#92400e',
  },
  cancelButton: {
    marginBottom: spacing[4],
  },
  infoText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
});
